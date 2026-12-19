import {expect} from '@playwright/test';
import {spawn} from 'node:child_process';
import {join,resolve,basename} from 'node:path';
import {readdirSync,readFileSync,existsSync,statSync,openSync,readSync,closeSync} from 'node:fs';
import {randomUUID,createHash} from 'node:crypto';
import {root} from '../results';

const reports=join(root,'Reports');
const names=()=>existsSync(reports)?readdirSync(reports):[];
export const digest=(file:string)=>createHash('sha256').update(readFileSync(file)).digest('hex');

/** Checks one individual report and returns [report, screenshot, video]. */
export function evidence(file:string,id:string,run:string,failed=false){
  const html=readFileSync(file,'utf8');
  const slug=basename(file).replace(/_\d{8}_\d{6}_[a-f0-9]{6}\.html$/,'');
  expect(slug.startsWith(id+'_')).toBeTruthy();
  expect(basename(file)).toMatch(/_\d{8}_\d{6}_[a-f0-9]{6}\.html$/);
  expect(html).toContain('<b>'+(failed?'Échec':'Réussi')+'</b>');
  expect(html).toMatch(/\d+\.\d{2} s\s*<p>Début le [^<]*\d{4}/);
  const files=[file];
  for(const [folder,suffix,signature] of [
    ['Screenshots',failed?'_failed.png':'_passed.png','89504e470d0a1a0a'],
    ['Videos','.webm','1a45dfa3']
  ]){
    const relative='../'+folder+'/'+slug+'_'+run+suffix;
    expect(html).toContain('href="'+relative+'"');
    const path=resolve(reports,relative);
    expect(statSync(path).size).toBeGreaterThan(64);
    const fd=openSync(path,'r');
    try{
      const bytes=Buffer.alloc(signature.length/2);
      readSync(fd,bytes,0,bytes.length,0);
      expect(bytes.toString('hex')).toBe(signature);
    }finally{closeSync(fd)}
    files.push(path);
  }
  return files;
}

// Use an independent process and run ID so evidence cannot be reused by mistake.
export async function execute(ids:string[],extra:NodeJS.ProcessEnv={}){
  const probe=ids[0]==='PROBE055';
  const run='audit_'+randomUUID();
  const before=new Set(names());
  const args=probe?['-c','controles/probe.config.ts']:['--grep',ids.map(id=>id+'\\b').join('|')];
  const child=spawn(process.execPath,[require.resolve('@playwright/test/cli'),'test',...args,
    '--workers=1','--retries=0','--reporter=list,./rapport-jde.ts','--output=node_modules/.cache/jde-qa/audit-child'],
    {env:{...process.env,...extra,JDE_QA_RUN:run,QA_PROBE:probe?'1':'0'},
    stdio:['ignore','pipe','inherit']});
  let output='';
  child.stdout.on('data',chunk=>{output+=chunk;process.stdout.write(chunk)});
  const code=await new Promise<number|null>((ok,fail)=>{
    child.once('error',fail);child.once('close',ok);
  });
  expect(code).toBe(probe?1:0);
  expect(output.split('[QA] Page de test fermée.').length-1).toBe(ids.length);
  // Only the child's own reports: the parent may write its previous report meanwhile.
  const added=names().filter(n=>!before.has(n)&&n.endsWith('.html')&&readFileSync(join(reports,n),'utf8').includes('data-child="1"'));
  expect(added).toHaveLength(ids.length);
  const files=ids.map(id=>{
    const found=added.filter(n=>n.startsWith(id+'_'));
    expect(found).toHaveLength(1);
    const file=join(reports,found[0]);
    if(probe)expect(readFileSync(file,'utf8')).toContain('QA_EXPECTED_FAILURE_055');
    return evidence(file,id,run,probe);
  });
  return Object.assign(files,{output});
}
