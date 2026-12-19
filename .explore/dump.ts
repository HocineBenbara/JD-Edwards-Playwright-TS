import type { Page, Frame } from '@playwright/test';
import { writeFileSync, appendFileSync } from 'node:fs';
export const OUT = 'C:/Users/Adel/AppData/Local/Temp/claude/s/251558131983/scratchpad/explore/dump.txt';
export async function frame(page: Page): Promise<Frame> {
  const h = await page.locator('#e1menuAppIframe').elementHandle();
  return (await h!.contentFrame())!;
}
export async function dump(page: Page, label: string) {
  const f = await frame(page);
  const data = await f.evaluate(() => {
    const vis = (e: Element) => { const r = (e as HTMLElement).getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    const form = (document.body.innerText.match(/P\w+_W\w+/g) || []).join(',');
    const heading = [...document.querySelectorAll('.JSFormTitle, #jdeFormTitle0, span.FormTitle')].map(e => (e as HTMLElement).innerText).join('|');
    const inputs = [...document.querySelectorAll('input,select,textarea')].filter(vis).map(e => {
      const i = e as HTMLInputElement;
      return [i.tagName, i.id, i.name, i.title, i.type, JSON.stringify(i.value).slice(0, 40), i.readOnly ? 'RO' : ''].join(' ');
    });
    const buttons = [...document.querySelectorAll('[id^="hc_"],[id^="C0_"][type=button], button')].filter(vis).map(e => e.id + ' ' + ((e as HTMLElement).title || (e as HTMLElement).innerText || '').trim().slice(0, 40));
    const errors = [...document.querySelectorAll('[id*="Error"], .errortext, .ErrorText, #INYFEContent')].filter(vis).map(e => (e as HTMLElement).innerText.trim().slice(0, 300));
    return { form, heading, inputs, buttons, errors, text: document.body.innerText.slice(0, 1500) };
  });
  const s = '\n######## ' + label + '\nFORM ' + data.form + '\nHEAD ' + data.heading + '\nERR ' + JSON.stringify(data.errors) + '\n' + data.inputs.join('\n') + '\nBUTTONS ' + data.buttons.join(' ; ') + '\nTEXT ' + data.text.replace(/\n+/g, ' / ');
  appendFileSync(OUT, s);
  await page.screenshot({ path: 'C:/Users/Adel/AppData/Local/Temp/claude/s/251558131983/scratchpad/explore/' + label.replace(/\W+/g, '_') + '.png' });
}
