import {test,expect} from '@playwright/test';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {writeFileSync,readdirSync} from 'node:fs';
import {test as jde} from '../fixtures/jde';
import {root} from '../results';
import {execute,digest} from './preuves';

/**
 * Framework checks TC051–TC060, adapted from the SAP project.
 * They run real EnterpriseOne scenarios in child processes (run ID audit_…)
 * and verify sessions, isolation, recovery and the evidence those runs leave.
 */

test('TC051 – Sign in with an isolated browser',async()=>{
  // A new process means a new browser and context: nothing is inherited from this run.
  const {output}=await execute(['TC030']);
  expect(output.split('[QA] Connexion EnterpriseOne.').length-1,'One automatic sign-in').toBe(1);
});

test('TC052 – Reuse the live session across tests',async()=>{
  // Two read-only inquiries in one worker must share a single EnterpriseOne sign-in.
  const {output}=await execute(['TC031','TC033']);
  expect(output.split('[QA] Connexion EnterpriseOne.').length-1,'Sign-ins for two tests').toBe(1);
});

jde('TC053 – Return to an application from the Open Applications menu',async({view})=>{
  await view.open('P01012','Work With Addresses');
  await view.open('P4310','Work With Order Headers');
  const page=view.e1.page;
  // The shell lists every running application; pick the address book again.
  await page.getByRole('menuitem',{name:'Open Applications'}).click();
  await page.getByText(/Work With Addresses/).filter({visible:true}).first().click();
  await expect(view.frame.getByText('Work With Addresses',{exact:true}).first()).toBeVisible();
  await expect(view.frame.locator('body')).toContainText('P01012_W');
});

jde('TC054 – Isolate filters between tests',async({view})=>{
  await view.open('P01012','Work With Addresses');
  await view.search();
  await view.filter('Alpha Name','QA_AUTO_'+Date.now());
  await view.expectNoRecords();
  // Closing the form discards the filter: a reopened form starts empty and finds rows.
  await view.closeAll();
  await view.open('P01012','Work With Addresses');
  await expect(view.qbe('Alpha Name')).toHaveValue('');
  await view.search();
  await expect(view.rows.nth(1)).toBeVisible();
});

test('TC055 – Recover after an intentional failure',async()=>{
  console.log('PROBE055 doit échouer volontairement. Attendez le résultat de TC055.');
  await execute(['PROBE055']);
  await execute(['TC030','TC031']);
});

test('TC056 – Verify individual test reports',async()=>{
  await execute(['TC007','TC008','TC009','TC010']);
});

test('TC057 – Open screenshot and video links',async({page})=>{
  const [[report,png,video]]=await execute(['TC030']);
  await page.goto(pathToFileURL(report).href);
  await page.getByRole('link',{name:'Voir la capture'}).click();
  await expect(page).toHaveURL(pathToFileURL(png).href);
  await expect.poll(()=>page.locator('img').evaluate((el:HTMLImageElement)=>el.naturalWidth)).toBeGreaterThan(0);
  await page.goto(pathToFileURL(report).href);
  await page.getByRole('link',{name:'Voir la vidéo'}).click();
  await expect(page).toHaveURL(pathToFileURL(video).href);
  await expect.poll(()=>page.locator('video').evaluate((el:HTMLVideoElement)=>el.videoWidth)).toBeGreaterThan(0);
});

test('TC058 – Review the video for exposed credentials',async({page},info)=>{
  // A human must watch the whole video: without JDE_REVIEW=1 the check is skipped, never passed.
  test.skip(process.env.JDE_REVIEW!=='1','Revue humaine requise : relancer avec JDE_REVIEW=1 et le navigateur visible');
  const [[,,video]]=await execute(['TC030']);
  const review=info.outputPath('revision.html');
  writeFileSync(review,`<!doctype html><meta charset="utf-8"><style>body{font:18px system-ui;margin:3%;background:#edf5fa}video{display:block;max-height:65vh;max-width:100%}button{padding:12px;margin:8px}</style>
  <h2>TC058 · Visionnez toute la vidéo</h2>
  <p>La session EnterpriseOne est-elle visible sans identifiant, mot de passe ni jeton de connexion ?</p>
  <video controls src="${pathToFileURL(video).href}"></video>
  <button disabled onclick="document.body.dataset.result='yes'">Oui, vidéo vérifiée</button>
  <button onclick="document.body.dataset.result='no'">Non, anomalie</button>
  <button onclick="document.body.dataset.result='skip'">Non vérifié</button>
  <script>document.querySelector('video').onended=()=>document.querySelector('button').disabled=false</script>`);
  console.log('Dans Chromium, lancez la vidéo puis choisissez votre verdict.');
  await page.goto(pathToFileURL(review).href);
  await page.locator('body[data-result]').waitFor({timeout:300000});
  const verdict=await page.locator('body').getAttribute('data-result');
  test.skip(verdict==='skip','Vidéo non vérifiée');
  expect(verdict,'Contrôle visuel de confidentialité').toBe('yes');
});

test('TC059 – Preserve evidence across test runs',async()=>{
  const [first]=await execute(['TC030']);
  const hashes=first.map(digest);
  const [second]=await execute(['TC030']);
  expect(new Set([...first,...second]).size).toBe(6);
  expect(first.map(digest)).toEqual(hashes);
});

test('TC060 – Verify the results folder structure',async()=>{
  await execute(['TC030']);
  const folders=readdirSync(root,{withFileTypes:true}).filter(x=>x.isDirectory()).map(x=>x.name).sort();
  // Traces only appears after a failure; every other folder is mandatory.
  expect(folders.filter(f=>f!=='Traces')).toEqual(['Playwright','Reports','Screenshots','Videos']);
  for(const [folder,ext] of [['Reports','.html'],['Screenshots','.png'],['Videos','.webm'],['Traces','.zip']]){
    if(!folders.includes(folder))continue;
    const entries=readdirSync(join(root,folder),{withFileTypes:true});
    expect(entries.filter(e=>!e.name.startsWith('.') && (!e.isFile() || !e.name.toLowerCase().endsWith(ext))).map(e=>e.name)).toEqual([]);
  }
});
