#!/usr/bin/env node
/** Codex -> OpenCode -> Muse. Node >=18, no npm dependencies or daemon. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { createHash } from 'node:crypto';

export const FREE = 'opencode/muse-spark-1.3-contributor-free';
const ROUTES = [FREE, 'opencode/muse-spark-1.3', 'opencode-go/muse-spark-1.3-contributor'];
const BASE = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const sha = value => createHash('sha256').update(value).digest('hex');
const json = (file, value) => fs.writeFileSync(file, JSON.stringify(value, null, 2) + '\n', {mode:0o600});
const redact = text => text.replace(/(?:sk-proj-|sk-|ghp_|github_pat_)[A-Za-z0-9_-]{16,}/g, '[REDACTED]');

export function checkModel(model, paid = false) {
  if (!ROUTES.includes(model)) throw new Error('Only the documented Muse Spark 1.3 routes are supported; verify any new ID before adding it.');
  if (model !== FREE && !paid) throw new Error('This route may be paid; explicit --allow-paid approval is required. No automatic fallback.');
  return model;
}
export function checkText(text) {
  if (text.includes('\0')) throw new Error('Binary input is not allowed.');
  if (/-----BEGIN [A-Z ]*PRIVATE KEY-----|(?:sk-proj-|ghp_|github_pat_)[A-Za-z0-9_-]{16,}/.test(text)) throw new Error('Possible secret detected; remove it before external transmission.');
  return text;
}
export function collectFiles(root, names = []) {
  root = fs.realpathSync(root);
  let total = 0;
  return [...new Set(names)].map(name => {
    const parts = name.replaceAll('\\', '/').split('/');
    if (path.isAbsolute(name) || /^[A-Za-z]:/.test(name) || parts.some(p => !p || p === '..' || p === '.' || p.includes(':') || /^\.(git|agents|codex|claude|opencode|ssh|aws|azure|npmrc|pypirc|netrc)$|^\.env(?:\.|$)/i.test(p)) || /\.(db|sqlite\d*|pem|key|p12|pfx|log|zip|gz|bak)$/i.test(name)) throw new Error(`Disallowed input path: ${name}`);
    let source = root;
    for (const part of parts) { source = path.join(source, part); if (fs.lstatSync(source).isSymbolicLink()) throw new Error(`Symlink input rejected: ${name}`); }
    const stat = fs.statSync(source);
    if (!stat.isFile() || stat.size > 512 * 1024) throw new Error(`Input must be a regular text file <=512 KiB: ${name}`);
    total += stat.size; if (total > 2 * 1024 * 1024) throw new Error('Explicit input bundle exceeds 2 MiB; split the task.');
    const text = checkText(new TextDecoder('utf-8', {fatal:true}).decode(fs.readFileSync(source)));
    return {name:parts.join('/'), text, sha256:sha(text)};
  });
}
export function cleanEnv(home, parent = process.env) {
  const env = {};
  for (const k of ['PATH','Path','SystemRoot','SYSTEMROOT','WINDIR','COMSPEC','PATHEXT','SystemDrive','TEMP','TMP','TMPDIR','LANG','LC_ALL','HTTPS_PROXY','HTTP_PROXY','NO_PROXY','https_proxy','http_proxy','no_proxy','SSL_CERT_FILE','SSL_CERT_DIR','NODE_EXTRA_CA_CERTS']) if (parent[k]) env[k] = parent[k];
  Object.assign(env, {HOME:home, USERPROFILE:home, XDG_CONFIG_HOME:path.join(home,'config'), XDG_DATA_HOME:path.join(home,'data'), XDG_CACHE_HOME:path.join(home,'cache'), XDG_STATE_HOME:path.join(home,'state'), APPDATA:path.join(home,'config'), LOCALAPPDATA:path.join(home,'data'), NO_COLOR:'1'});
  return env;
}
export function makeConfig(model, mode, authenticated) {
  const permission = {'*':'deny',read:'allow',glob:'allow',grep:'allow',edit:mode === 'build' ? 'allow':'deny',bash:'deny',task:'deny',skill:'deny',webfetch:'deny',websearch:'deny',external_directory:'deny',question:'deny'};
  const provider = model.split('/')[0];
  return {$schema:'https://opencode.ai/config.json',model,small_model:model,enabled_providers:[provider],default_agent:'modellgihjt-muse',share:'disabled',autoupdate:false,snapshot:false,permission,agent:{'modellgihjt-muse':{description:'Bounded Muse worker; parent Codex integrates and runs tests.',mode:'primary',model,steps:12,permission}},...(authenticated ? {provider:{[provider]:{options:{apiKey:'{env:MODELLGIHJT_MUSE_API_KEY}'}}}}:{})};
}
function command(binary) {
  let found = binary || 'opencode';
  if (!path.isAbsolute(found)) {
    const extensions = process.platform === 'win32' ? ['', '.exe', '.cmd', '.bat'] : [''];
    found = (process.env.PATH || process.env.Path || '').split(path.delimiter).flatMap(p => extensions.map(e => path.join(p, found + e))).find(p => fs.existsSync(p)) || '';
  }
  if (!found || !fs.existsSync(found)) throw new Error('OpenCode is not installed/on PATH. Install the official opencode-ai CLI on this computer, then retry.');
  if (/\.(cmd|bat)$/i.test(found)) {
    const entry = path.join(path.dirname(found),'node_modules','opencode-ai','bin','opencode');
    if (!fs.existsSync(entry)) throw new Error('Unknown Windows command shim. Pass --opencode with the actual opencode.exe or official Node entry path.');
    return [process.execPath, entry];
  }
  if (/\.(mjs|cjs|js)$/i.test(found)) return [process.execPath, found];
  return [found];
}
export function execFile(cmd, args, {cwd, env, input = '', timeout = 180}) {
  return new Promise(resolve => {
    let stdout = '', stderr = '', timedOut = false, overflow = false;
    const child = spawn(cmd[0], [...cmd.slice(1), ...args], {cwd,env,shell:false,windowsHide:true,detached:process.platform !== 'win32',stdio:['pipe','pipe','pipe']});
    const stop = () => {
      if (!child.pid) return;
      if (process.platform === 'win32') spawn('taskkill', ['/PID',String(child.pid),'/T','/F'], {windowsHide:true,stdio:'ignore'}).on('error',()=>child.kill());
      else { try { process.kill(-child.pid, 'SIGKILL'); } catch { child.kill('SIGKILL'); } }
    };
    const timer = setTimeout(() => { timedOut = true; stop(); }, timeout * 1000);
    child.stdout.on('data', chunk => { if (!overflow) stdout += chunk; if (stdout.length > 8 * 1024 * 1024) {overflow = true;stop();} });
    child.stderr.on('data', chunk => { if (stderr.length < 128 * 1024) stderr += chunk; });
    child.stdin.on('error', () => {});
    child.on('error', error => {clearTimeout(timer);resolve({code:1,stdout,stderr:error.message,timedOut,overflow});});
    child.on('close', code => {clearTimeout(timer);resolve({code:code ?? 1,stdout,stderr,timedOut,overflow});});
    child.stdin.end(input);
  });
}
export function parseEvents(stdout, code) {
  const texts = [], errors = []; let finished = false, session = null;
  for (const line of stdout.split(/\r?\n/)) {
    let event; try { event = JSON.parse(line); } catch { continue; }
    session ||= event.sessionID || event.part?.sessionID || null;
    if (event.type === 'text' && typeof event.part?.text === 'string') texts.push(event.part.text);
    if (event.type === 'error') errors.push(String(event.error?.message || event.error?.data?.message || 'OpenCode error event'));
    if (event.type === 'step_finish' && event.part?.reason === 'stop') finished = true;
  }
  const text = texts.join('\n');
  return {ok:code === 0 && errors.length === 0 && finished && text.trim().length > 0,text,errors,session};
}
function changesIn(workspace, inputs) {
  const before=new Map(inputs.map(i=>[i.name,i.sha256])), after=new Map(), changes=[];
  function walk(dir, prefix='') {
    for(const item of fs.readdirSync(dir,{withFileTypes:true})) {
      const name=prefix+item.name, file=path.join(dir,item.name);
      if(item.isSymbolicLink()) {changes.push({name,status:'unsafe_symlink'});continue;}
      if(item.isDirectory()) walk(file,name+'/');
      else if(item.isFile()) after.set(name,sha(fs.readFileSync(file)));
    }
  }
  walk(workspace);
  for(const [name,digest] of after) if(before.get(name)!==digest) changes.push({name,status:before.has(name)?'modified':'created',sha256:digest});
  for(const name of before.keys()) if(!after.has(name)) changes.push({name,status:'deleted'});
  return changes;
}
function credential(provider) {
  const variable = provider === 'opencode-go' ? 'OPENCODE_GO_API_KEY':'OPENCODE_API_KEY';
  if (process.env[variable]) return process.env[variable];
  const file = path.join(process.env.XDG_DATA_HOME || path.join(os.homedir(),'.local','share'),'opencode','auth.json');
  if (!fs.existsSync(file)) return '';
  let entry;
  try { entry = JSON.parse(fs.readFileSync(file,'utf8'))[provider]; } catch { throw new Error('Could not parse the local OpenCode auth file. Inspect it locally; do not paste credentials into chat.'); }
  return entry?.type === 'api' && typeof entry.key === 'string' ? entry.key : '';
}
export async function runMuse(options) {
  const model = checkModel(options.model || FREE, options.allowPaid);
  if (!['public','synthetic'].includes(options.data)) throw new Error('Use --data public or --data synthetic only after reviewing the prompt and every input file for approved external use.');
  if (!['review','build'].includes(options.mode || 'review')) throw new Error('Mode must be review or build.');
  const task = checkText(options.taskText || '');
  if (!task.trim() || Buffer.byteLength(task) > 64 * 1024) throw new Error('Task must contain 1..65536 bytes of reviewed text.');
  const inputs = collectFiles(options.root || process.cwd(), options.files || []);
  const cmd = command(options.opencode);
  const timeout = Number(options.timeout || 180);
  if (!Number.isFinite(timeout) || timeout < 1 || timeout > 1800) throw new Error('Timeout must be between 1 and 1800 seconds.');
  const runDir = fs.mkdtempSync(path.join(os.tmpdir(),'modellgihjt-muse-'));
  const workspace = path.join(runDir,'work'), home = path.join(runDir,'home');
  fs.mkdirSync(workspace,{mode:0o700}); fs.mkdirSync(home,{mode:0o700});
  for (const item of inputs) { const file=path.join(workspace,item.name);fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,item.text,{mode:0o600}); }
  const key = credential(model.split('/')[0]);
  const env = cleanEnv(home); if (key) env.MODELLGIHJT_MUSE_API_KEY = key;
  env.OPENCODE_CONFIG_CONTENT = JSON.stringify(makeConfig(model,options.mode || 'review',Boolean(key)));
  const receipt = {requestedModel:model,liveProviderAttested:false,startedAt:new Date().toISOString(),mode:options.mode || 'review',dataClass:options.data,taskSha256:sha(task),inputs:inputs.map(({name,sha256})=>({name,sha256})),workspace,status:'checking'};
  const persist = () => json(path.join(runDir,'receipt.json'),receipt);
  persist();
  const listed = await execFile(cmd,['models',model.split('/')[0],'--refresh'],{cwd:workspace,env,timeout:Math.min(timeout,60)});
  if (listed.code !== 0 || listed.timedOut || !listed.stdout.split(/\r?\n/).map(s=>s.trim()).includes(model)) {
    Object.assign(receipt,{status:'model_unavailable',finishedAt:new Date().toISOString()});persist();
    return {ok:false,text:'',runDir,receipt,error:'Exact Muse model is unavailable. Check installation, authentication, plan/region and current model list; no fallback was run.'};
  }
  if (options.doctor) {receipt.status='model_listed_not_call_tested';persist();return {ok:true,text:'',runDir,receipt};}
  const prompt = `You are a bounded worker for a parent Codex session. Work only on this task and the files in this workspace. Do not delegate or access external data. Shell/test execution is disabled; never claim you ran tests. Return a concise summary, changed paths, suggested checks and unresolved issues. The parent reviews and integrates your result.\nMode: ${receipt.mode}.\nTask:\n${task}`;
  const result = await execFile(cmd,['run','--model',model,'--agent','modellgihjt-muse','--format','json','--title','modellgihjt Muse task'],{cwd:workspace,env,input:prompt,timeout});
  const parsed = parseEvents(result.stdout,result.code);
  const safe = value => redact(key ? value.split(key).join('[REDACTED]') : value);
  const ok = parsed.ok && !result.timedOut && !result.overflow;
  Object.assign(receipt,{status:ok?'response_received':result.timedOut?'timeout':'failed_or_incomplete',exitCode:result.code,sessionId:parsed.session,finishedAt:new Date().toISOString(),errors:parsed.errors.map(safe),changes:changesIn(workspace,inputs)});
  persist();fs.writeFileSync(path.join(runDir,'response.md'),safe(parsed.text),{mode:0o600});
  if (!ok) fs.writeFileSync(path.join(runDir,'error.txt'),safe(result.stderr).slice(0,16384),{mode:0o600});
  return {ok,text:safe(parsed.text),runDir,receipt,error:ok?undefined:'Muse did not return a complete successful response. Inspect receipt.json and error.txt; no retry or model fallback was run.'};
}
export function readLocal() {
  const file=path.join(BASE,'muse.local.json');
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file,'utf8')) : {};
}
async function main() {
  const {values:v,positionals} = parseArgs({allowPositionals:true,options:{help:{type:'boolean'},model:{type:'string'},opencode:{type:'string'},root:{type:'string'},task:{type:'string'},file:{type:'string',multiple:true},mode:{type:'string'},data:{type:'string'},timeout:{type:'string'},'allow-paid':{type:'boolean'}}});
  if (v.help || !positionals.length) {console.log('Usage: node scripts/muse.mjs doctor|smoke|run [--opencode PATH] [--model ID --allow-paid]\nrun: --task FILE --root PROJECT --file RELATIVE_FILE (repeat) --data public|synthetic [--mode review|build]\nOnly explicit files are copied; originals are never edited. Contributor data may be used for training.\nSetup after connection test: node scripts/setup.mjs --help');return;}
  const action=positionals[0]; if (!['doctor','smoke','run'].includes(action)) throw new Error('Expected doctor, smoke or run.');
  const local=readLocal();
  const result=await runMuse({model:v.model || local.model || FREE,opencode:v.opencode || local.opencode,allowPaid:v['allow-paid'] || (!v.model && local.allowPaid === true),root:v.root,files:action==='run' ? v.file || [] : [],mode:action==='run' ? v.mode || 'review':'review',data:action==='run' ? v.data:'synthetic',taskText:action==='run' ? fs.readFileSync(v.task || '', 'utf8'):'Do not use tools. Return exactly MUSE_SMOKE_OK',doctor:action==='doctor',timeout:v.timeout});
  if (action==='smoke' && result.ok && result.text.trim()!=='MUSE_SMOKE_OK') {result.ok=false;result.error='Smoke response did not match the expected token.';}
  console.log(JSON.stringify(result,null,2));if(!result.ok) process.exitCode=1;
}
if (process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href === import.meta.url) main().catch(error => {console.error(redact(error.message));process.exitCode=1;});
