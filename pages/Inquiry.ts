import { expect, test, type Locator } from '@playwright/test';
import { E1 } from './EnterpriseOne';
import { S } from './selectors';
import { screen } from '../results';

/**
 * Page object for the EnterpriseOne "Work With …" find/browse forms.
 * Every form runs in the #e1menuAppIframe frame and shares the same layout:
 * header filters, a QBE (query by example) row above the grid, and grid rows.
 */
export class Inquiry {
  constructor(readonly e1: E1) {}
  get frame() { return this.e1.app; }
  /** Grid data rows (the QBE row and the headers have no selection cell). */
  get rows() { return this.frame.locator('tr:has(> td.JSSelectGrid)'); }
  get find() { return this.frame.locator(S.toolbar.find); }
  /** QBE inputs: one per visible column, titled with the column name. */
  get fields() { return this.frame.locator('input[name^="qbe"]'); }
  get noRecords() { return this.frame.getByText('No records found.', { exact: true }).first(); }

  async capture(name: string) {
    await test.info().attach(name, { body: await this.e1.page.screenshot(), contentType: 'image/png' });
  }

  /** Opens an application with Fast Path and waits for its form and Find button. */
  async open(code: string, heading: string) {
    await this.e1.openApp(code);
    await expect(this.frame.locator('body')).toContainText(code + '_W', { timeout: 60000 });
    await expect(this.frame.getByText(heading, { exact: true }).first()).toBeVisible();
    await expect(this.find).toBeVisible();
  }

  /** Runs Find and waits for at least one grid row. */
  async search() {
    await this.find.click();
    await expect(this.rows.first(), 'Rows in the grid').toBeVisible({ timeout: 35000 });
  }

  /** Column titles in grid order, read from the QBE row. */
  async titles() {
    return this.fields.evaluateAll(list => list.map(el => el.getAttribute('title')));
  }

  /** Grid cell of a row for a column title. Cells are offset by 2 (selection columns). */
  async cell(row: Locator, column: string) {
    const index = (await this.titles()).indexOf(column);
    expect(index, 'Column ' + column).toBeGreaterThanOrEqual(0);
    return row.locator('td').nth(index + 2);
  }

  /** Trimmed text of one column for every loaded row. */
  async column(column: string) {
    const index = (await this.titles()).indexOf(column);
    expect(index, 'Column ' + column).toBeGreaterThanOrEqual(0);
    return this.rows.evaluateAll((rows, i) =>
      rows.map(r => ((r.querySelectorAll('td')[i] as HTMLElement | undefined)?.innerText ?? '').trim()), index + 2);
  }

  /** QBE input of a column. */
  qbe(column: string) {
    return this.fields.and(this.frame.getByTitle(column, { exact: true }));
  }

  /** Fills a QBE filter and runs Find. */
  async filter(column: string, value: string) {
    await this.qbe(column).fill(value);
    await this.find.click();
  }

  /**
   * QBE search for one key that must come back exactly (or not at all).
   * EnterpriseOne sometimes drops a QBE value typed while the form refreshes:
   * the value is checked before Find and Find is run again if it was lost.
   * With exists=true an empty answer is also repeated: the record is known to exist.
   */
  async searchKey([column, value]: [string, string], exists = false) {
    for (let attempt = 1; ; attempt++) {
      const input = this.qbe(column);
      // Typed key by key (EnterpriseOne reads QBE values from keyboard events), then
      // retyped if a late form refresh cleared it.
      await expect(async () => {
        if ((await input.inputValue()) !== value) {
          await input.click();
          await input.fill('');
          await input.pressSequentially(value);
        }
        await this.e1.page.waitForTimeout(1500);
        expect(await input.inputValue()).toBe(value);
      }, 'QBE ' + column + ' keeps ' + value).toPass({ timeout: 45000 });
      await this.find.click();
      // Read the grid until the same answer is seen three times in a row.
      let last = '', same = 0;
      for (let i = 0; i < 25 && same < 3; i++) {
        await this.e1.page.waitForTimeout(1000);
        let state = 'wait';
        if ((await this.rows.count()) === 0) state = await this.noRecords.isVisible() ? 'none' : 'wait';
        else {
          const values = [...new Set((await this.column(column)).filter(Boolean))];
          state = values.length === 1 && values[0] === value ? 'match' : 'other';
        }
        same = state === last && state !== 'wait' ? same + 1 : 1;
        last = state;
      }
      if (last === 'match' || (last === 'none' && !exists) || attempt === 3) return;
      test.info().annotations.push({ type: 'observed', description: `QBE ${column} = ${value}: ${last}, Find repeated` });
    }
  }


  /** Header filter by its stable control id (e.g. C0_113 for Supplier on P4310). */
  async header(id: string, title: string, value: string) {
    const field = this.frame.locator('#' + id);
    await expect(field).toHaveAttribute('title', title);
    await field.fill(value);
    await this.find.click();
  }

  /**
   * Waits until every loaded row holds the expected value in a column.
   * Polling matters: right after Find the grid still shows the previous rows.
   */
  async expectOnly(column: string, value: string) {
    // Blank cells belong to totals or placeholder rows, not to records.
    await expect.poll(async () => [...new Set((await this.column(column)).filter(Boolean))], {
      message: 'Every loaded row has ' + column + ' = ' + value, timeout: 35000,
    }).toEqual([value]);
  }

  /** Waits until every loaded record contains a text in a column (case-insensitive). */
  async expectContains(column: string, text: string) {
    await expect.poll(async () => {
      const values = (await this.column(column)).filter(Boolean);
      return values.length > 0 && values.every(v => v.toLowerCase().includes(text.toLowerCase()));
    }, { message: 'Every loaded row has ' + column + ' containing ' + text, timeout: 35000 }).toBe(true);
  }

  /**
   * The form answers a search with no data. Most forms show "No records found."
   * and an empty grid; P0411 shows "Records 1 - 1" with one blank row instead.
   */
  async expectNoRecords() {
    const state = async () => {
      if (await this.noRecords.isVisible()) return (await this.rows.count()) === 0 ? 'message' : 'rows';
      const keys = await this.rows.evaluateAll(rows => rows.map(r => ((r.querySelectorAll('td')[2] as HTMLElement | undefined)?.innerText ?? '').trim()));
      return keys.length === 1 && keys[0] === '' ? 'blank row' : 'rows';
    };
    await expect.poll(state, { message: 'Empty search result', timeout: 35000 }).not.toBe('rows');
    test.info().annotations.push({ type: 'observed', description: 'No data • ' + await state() });
  }

  /**
   * EnterpriseOne only renders the grid cells of on-screen columns. Widening the
   * viewport before Find renders far columns too (e.g. Supplier Number on P0411).
   * The fixture restores the normal size after the test.
   */
  async wide() {
    await this.e1.page.setViewportSize({ width: 5200, height: screen.height });
  }

  /** Back to the Full HD page once the far columns are read, so the video stays readable. */
  async normal() {
    await this.e1.page.setViewportSize(screen);
  }

  /** Selects the first grid row and opens it with Select (read-only review). */
  async selectFirst() {
    await this.rows.first().locator('td').nth(2).click();
    await this.frame.locator(S.toolbar.select).click();
  }

  /** Leaves a revision form with Cancel so that nothing is ever saved. */
  async cancel(backTo: string) {
    await this.frame.locator('#hc_Cancel').click();
    await expect(this.frame.getByText(backTo, { exact: true }).first()).toBeVisible({ timeout: 30000 });
  }

  /**
   * Closes the forms opened by a test so the next test starts from a clean shell.
   * Only Cancel and Close are used: they never save data.
   */
  async closeAll() {
    for (let i = 0; i < 6; i++) {
      const cancel = this.frame.locator('#hc_Cancel');
      const close = this.frame.locator('#hc_Close');
      const button = (await cancel.isVisible().catch(() => false)) ? cancel
        : (await close.isVisible().catch(() => false)) ? close : null;
      if (!button) return;
      await button.click({ timeout: 5000 }).catch(() => undefined);
      await this.e1.page.waitForLoadState('domcontentloaded').catch(() => undefined);
      await expect(button).toBeHidden({ timeout: 8000 }).catch(() => undefined);
    }
  }

  /** Filters on the first row's Address Number and checks that only that record remains. */
  async filterAddress() {
    const number = this.rows.first().locator('td').nth(2);
    const value = (await number.innerText()).trim();
    expect(value).toMatch(/^\d+$/);
    await expect(this.rows.nth(1)).toBeVisible();
    await this.filter('Address Number', value);
    // P03013 lists one row per company: every remaining row must carry the number.
    await this.expectOnly('Address Number', value);
    return value;
  }
}

/** Parses an EnterpriseOne amount such as "5,000.00-" or "(20.00)". Blank means zero. */
export function amount(text: string) {
  const clean = text.replace(/[,\s]/g, '');
  if (!clean) return 0;
  const negative = clean.endsWith('-') || /^\(.*\)$/.test(clean) || clean.startsWith('-');
  const value = Number(clean.replace(/[()\-]/g, ''));
  if (Number.isNaN(value)) throw Error('Montant illisible : ' + text);
  return negative ? -value : value;
}
