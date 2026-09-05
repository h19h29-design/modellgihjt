import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const source = new URL('../scripts/muse.mjs', import.meta.url);
const temp = () => fs.mkdtempSync(path.join(os.tmpdir(), 'muse-test-'));

test('an executable Muse bridge exists, not only a model policy', async () => {
  assert.ok(fs.existsSync(source), 'missing Codex -> OpenCode -> Muse executable');
  const m = await import(source);
  assert.equal(typeof m.runMuse, 'function');
});

test('Muse execution contracts', async t => {
  assert.ok(fs.existsSync(source), 'bridge must exist before its contracts can pass');
  const m = await import(source);
  await t.test('only approved Muse 1.3 routes; no automatic paid fallback', () => {
    assert.equal(m.checkModel(m.FREE, false), m.FREE);
    assert.throws(() => m.checkModel('opencode/muse-spark-1.3', false), /paid/i);
    assert.throws(() => m.checkModel('opencode/gpt-6-astra', true), /Muse/);
    assert.equal(m.checkModel('opencode-go/muse-spark-1.3-contributor', true), 'opencode-go/muse-spark-1.3-contributor');
  });
  await t.test('isolated environment drops unrelated credentials and overrides', () => {
    const env = m.cleanEnv('/tmp/isolated', { PATH: '/bin', HOME: '/real', GITHUB_TOKEN: 'no', OPENAI_API_KEY: 'no', OPENCODE_CONFIG_CONTENT: 'bad' });
    assert.equal(env.GITHUB_TOKEN, undefined); assert.equal(env.OPENAI_API_KEY, undefined);
    assert.equal(env.OPENCODE_CONFIG_CONTENT, undefined); assert.notEqual(env.HOME, '/real');
  });
  await t.test('model and small_model pinned; no shell, recursion or automatic sharing', () => {
    const c = m.makeConfig(m.FREE, 'build', false);
    assert.equal(c.model, m.FREE); assert.equal(c.small_model, m.FREE);
    assert.equal(c.share, 'disabled');
    assert.equal(c.agent['modellgihjt-muse'].permission.bash, 'deny');
    assert.equal(c.agent['modellgihjt-muse'].permission.task, 'deny');
    assert.equal(c.agent['modellgihjt-muse'].permission.external_directory, 'deny');
    assert.equal(m.makeConfig(m.FREE, 'review', false).agent['modellgihjt-muse'].permission.edit, 'deny');
  });
  await t.test('explicit source files only; traversal, credentials and binaries rejected', () => {
    const root = temp(); fs.writeFileSync(path.join(root, 'hello.ts'), 'export const n = 1;');
    fs.writeFileSync(path.join(root, '.env'), 'SECRET=x');
    fs.writeFileSync(path.join(root, 'x.db'), 'database');
    assert.equal(m.collectFiles(root, ['hello.ts'])[0].name, 'hello.ts');
    for (const name of ['../x.ts', '.env', 'x.db', '.git/config']) assert.throws(() => m.collectFiles(root, [name]));
    assert.throws(() => m.checkText('-----BEGIN PRIVATE KEY-----'), /secret/i);
    fs.rmSync(root, { recursive: true, force: true });
  });
  await t.test('symlinked input is not silently exported', () => {
    const root = temp(); fs.writeFileSync(path.join(root, 'a.ts'), 'x');
    fs.symlinkSync(path.join(root, 'a.ts'), path.join(root, 'b.ts'));
    assert.throws(() => m.collectFiles(root, ['b.ts']), /symlink/i);
    fs.rmSync(root, { recursive: true, force: true });
  });
  await t.test('process exit 0 alone is not a successful model answer', () => {
    assert.equal(m.parseEvents('', 0).ok, false);
    assert.equal(m.parseEvents('{"type":"error","error":{"message":"denied"}}', 0).ok, false);
    const events = [{type:'text',sessionID:'s1',part:{text:'done'}},{type:'step_finish',part:{reason:'stop'}}].map(JSON.stringify).join('\n');
    assert.equal(m.parseEvents(events, 0).ok, true);
    assert.equal(m.parseEvents(events, 2).ok, false);
  });
  await t.test('real subprocess wiring with a simulated provider returns receipt and leaves source untouched', async () => {
    const root = temp(), fixture = path.join(root, 'fake.mjs');
    fs.writeFileSync(path.join(root,'example.ts'),'original');
    fs.writeFileSync(fixture, `import fs from 'node:fs'; if(process.argv.includes('models')) console.log('${m.FREE}'); else { let s=''; for await(const c of process.stdin) s+=c; fs.writeFileSync('example.ts','updated copy'); console.log(JSON.stringify({type:'text',sessionID:'fixture-session',part:{text:'MUSE_SMOKE_OK'}})); console.log(JSON.stringify({type:'step_finish',part:{reason:'stop'}})); }`);
    const result = await m.runMuse({opencode:fixture, model:m.FREE, mode:'build', data:'synthetic', taskText:'Return MUSE_SMOKE_OK', files:['example.ts'], root, timeout:10});
    assert.equal(result.ok, true); assert.equal(result.text.trim(), 'MUSE_SMOKE_OK');
    assert.ok(fs.existsSync(path.join(result.runDir, 'receipt.json')));
    assert.equal(result.receipt.liveProviderAttested, false);
    assert.equal(fs.readFileSync(path.join(root,'example.ts'),'utf8'),'original');
    assert.equal(result.receipt.changes[0].status,'modified');
    fs.rmSync(result.runDir, {recursive:true,force:true}); fs.rmSync(root, {recursive:true,force:true});
  });
  await t.test('timeout stops subprocess rather than silently hanging', async () => {
    const root = temp(), fixture = path.join(root, 'hang.mjs');
    fs.writeFileSync(fixture, 'setInterval(() => {}, 1000)');
    const r = await m.execFile([process.execPath, fixture], [], {cwd:root, env:process.env, input:'', timeout:0.1});
    assert.equal(r.timedOut, true);
    fs.rmSync(root, {recursive:true,force:true});
  });
});

test('failed or missing responses never become successful results', async () => {
  const m=await import(source), root=temp(), fixture=path.join(root,'fake.mjs');
  const opts={opencode:fixture,model:m.FREE,root,files:[],data:'synthetic',mode:'review',taskText:'synthetic check',timeout:5};
  fs.writeFileSync(fixture,`if(process.argv.includes('models')) console.log('${m.FREE}'); else {for await(const c of process.stdin){} console.log(JSON.stringify({type:'error',error:{message:'quota exhausted'}}));}`);
  const failed=await m.runMuse(opts);assert.equal(failed.ok,false);assert.equal(failed.receipt.status,'failed_or_incomplete');
  fs.writeFileSync(fixture,"console.log('opencode/unrelated-model')");
  const missing=await m.runMuse(opts);assert.equal(missing.ok,false);assert.equal(missing.receipt.status,'model_unavailable');
  await assert.rejects(m.runMuse({...opts,data:'confidential'}),/public/);
  for(const r of [failed,missing])fs.rmSync(r.runDir,{recursive:true,force:true});
  fs.rmSync(root,{recursive:true,force:true});
});
