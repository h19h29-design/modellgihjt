#!/usr/bin/env node
/** Connection-first installation. Does not install packages, buy plans, or collect keys. */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';
import {FREE,checkModel,runMuse} from './muse.mjs';
const SOURCE=fs.realpathSync(path.dirname(path.dirname(fileURLToPath(import.meta.url))));
const hash = file => createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const START='<!-- modellgihjt:muse:start -->', END='<!-- modellgihjt:muse:end -->';
function distribution() {
  const out=[];
  function visit(relative) {
    const full=path.join(SOURCE,relative),stat=fs.lstatSync(full);
    if(stat.isSymbolicLink()) throw new Error(`Symlink in distribution: ${relative}`);
    if(stat.isDirectory()) for(const item of fs.readdirSync(full)) visit(path.join(relative,item));
    else out.push(relative.replaceAll('\\','/'));
  }
  for(const item of ['SKILL.md','README.md','README.ko.md','agents','assets','references','scripts','tests']) visit(item);
  return out;
}
function defaultTarget() {
  const home=os.homedir(), codex=process.env.CODEX_HOME || path.join(home,'.codex');
  const paths=[path.join(home,'.agents','skills','modellgihjt'),path.join(codex,'skills','modellgihjt')];
  const found=[...new Set(paths.filter(p=>fs.existsSync(path.join(p,'SKILL.md'))).map(p=>fs.realpathSync(p)))];
  if(found.length>1) throw new Error('Multiple installed copies found. Inspect them and pass --target for the active copy; no copies were deleted.');
  return found[0] || paths[0];
}
function rejectLink(file) {
  let current=path.resolve(file);
  while(current!==path.dirname(current)) {
    if(fs.existsSync(current) && fs.lstatSync(current).isSymbolicLink()) throw new Error(`Symlink target: use the reviewed real path instead: ${current}`);
    current=path.dirname(current);
  }
}
function canonical(file) {
  let current=path.resolve(file);const tail=[];
  while(!fs.existsSync(current)){tail.unshift(path.basename(current));current=path.dirname(current);}
  return path.join(fs.realpathSync(current),...tail);
}
export async function setup(options={}) {
  const target=canonical(options.target || defaultTarget());
  const codex=process.env.CODEX_HOME || path.join(os.homedir(),'.codex');
  const defaultAgents=fs.existsSync(path.join(codex,'AGENTS.override.md')) ? path.join(codex,'AGENTS.override.md'):path.join(codex,'AGENTS.md');
  const agentsFile=canonical(options.agentsFile || defaultAgents);
  rejectLink(target);rejectLink(agentsFile);
  if(/[\r\n]/.test(target+agentsFile)) throw new Error('Newlines in installation paths are unsupported.');
  if(target!==SOURCE && (target.startsWith(SOURCE+path.sep) || SOURCE.startsWith(target+path.sep))) throw new Error('Install target and distribution must not contain one another.');
  const localFile=path.join(target,'muse.local.json');
  const local=fs.existsSync(localFile) ? JSON.parse(fs.readFileSync(localFile,'utf8')):{};
  const model=checkModel(options.model || local.model || FREE, options.allowPaid || (!options.model && local.allowPaid===true));
  const opencode=options.opencode || local.opencode;
  const files=distribution();
  const previous=JSON.parse(fs.readFileSync(path.join(SOURCE,'scripts','previous-release.json'),'utf8')).sha256;
  for(const rel of files) {
    const dest=path.join(target,rel);rejectLink(dest);
    if(fs.existsSync(dest) && hash(dest)!==hash(path.join(SOURCE,rel)) && hash(dest)!==previous[rel]) throw new Error(`Local modification preserved: ${dest}. Merge it with Codex before rerunning setup.`);
  }
  const old=fs.existsSync(agentsFile) ? fs.readFileSync(agentsFile,'utf8'):'';
  const startCount=old.split(START).length-1, endCount=old.split(END).length-1;
  if(startCount!==endCount || startCount>1 || (startCount && old.indexOf(START)>old.indexOf(END))) throw new Error('Malformed managed instruction block; original instructions were not changed.');
  const block=`${START}\n## Personal model routing: AUTO\nKeep the user-selected main model, including Astra, and normal native context handling. Ordinary tasks need no routing table or extra routing approval. Use modellgihjt only for material delegation/quota/risk/repeated-reasoning issues or explicit routing/Muse requests. This replaces only older user-level modellgihjt table-before-every-action rules, not sandbox or side-effect permissions.\nMuse is an external OpenCode CLI worker, not a Codex model alias. For a worthwhile independent public/synthetic task, read ${JSON.stringify(path.join(target,'references','muse.md'))} and use node ${JSON.stringify(path.join(target,'scripts','muse.mjs'))}. Pass only reviewed explicit files. Keep the active model for confidential work or when Muse is unavailable. Do not silently use paid fallback. The parent reviews changes, runs scoped tests and integrates; avoid duplicate whole-project checks.\n${END}`;
  const next=startCount ? old.replace(new RegExp(`${START}[\\s\\S]*?${END}`),block):old.trimEnd()+'\n\n'+block+'\n';
  const smoke=await runMuse({model,opencode,allowPaid:options.allowPaid || (!options.model && local.allowPaid===true),root:SOURCE,files:[],data:'synthetic',mode:'review',taskText:'Do not use any tools. Return exactly MUSE_SMOKE_OK',timeout:options.timeout});
  if(!smoke.ok || smoke.text.trim()!=='MUSE_SMOKE_OK') throw new Error(`Muse connection test failed; installation and Codex instructions are unchanged. Evidence: ${smoke.runDir}`);
  const stamp=Date.now().toString(), backup=target+'.backup-'+stamp;
  if(target!==SOURCE && fs.existsSync(target)) fs.cpSync(target,backup,{recursive:true,dereference:false});
  if(fs.existsSync(agentsFile)) fs.copyFileSync(agentsFile,agentsFile+'.backup-'+stamp);
  if(target!==SOURCE) for(const rel of files) {const dest=path.join(target,rel);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(path.join(SOURCE,rel),dest);}
  const state={version:1,model,opencode,allowPaid:model!==FREE,approvedData:'public-synthetic-only',lastSmokeAt:smoke.receipt.finishedAt,smokeSession:smoke.receipt.sessionId};
  fs.writeFileSync(localFile,JSON.stringify(state,null,2)+'\n',{mode:0o600});
  fs.mkdirSync(path.dirname(agentsFile),{recursive:true});fs.writeFileSync(agentsFile,next,{mode:0o600});
  return {ok:true,status:'smoke_passed_then_installed',target,agentsFile,backup:fs.existsSync(backup)?backup:null,smokeRunDir:smoke.runDir,note:'Reload skills/start a fresh Codex session. Native OS and real provider behavior still depend on this machine; no main model or global config.toml was changed.'};
}
async function main() {
  const {values:v}=parseArgs({options:{help:{type:'boolean'},target:{type:'string'},'agents-file':{type:'string'},opencode:{type:'string'},model:{type:'string'},'allow-paid':{type:'boolean'},timeout:{type:'string'}}});
  if(v.help){console.log('Usage: node scripts/setup.mjs [--target EXISTING_SKILL] [--agents-file EFFECTIVE_AGENTS_MD] [--opencode PATH] [--model MUSE_ID --allow-paid]\nRequires OpenCode installed and provider access on THIS machine. Sends only a synthetic smoke prompt, then updates skill and managed instructions with backups. Local customizations stop the update; no paid purchase or fallback.');return;}
  console.log(JSON.stringify(await setup({target:v.target,agentsFile:v['agents-file'],opencode:v.opencode,model:v.model,allowPaid:v['allow-paid'],timeout:v.timeout}),null,2));
}
if(process.argv[1] && pathToFileURL(path.resolve(process.argv[1])).href===import.meta.url) main().catch(error=>{console.error(error.message);process.exitCode=1;});
