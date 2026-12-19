import { expect, test, type Locator } from '@playwright/test';
import { Inquiry } from './Inquiry';

/**
 * Helpers for EnterpriseOne entry and revision forms (Add, Select, OK, Delete).
 * They extend the read-only Inquiry page object and are used only by the write
 * scenarios, which run when JDE_ALLOW_MUTATIONS=true.
 * Every control id and title below was read on the Steltix forms before use.
 */
export class Entry {
  constructor(readonly view: Inquiry) {}
  get frame() { return this.view.frame; }
  get page() { return this.view.e1.page; }
  get ok() { return this.frame.locator('#hc_OK'); }

  /**
   * Clicks Add once EnterpriseOne has finished loading the form: its "Loading..."
   * layer (#OpenIndicatorFloatLyr) covers the toolbar while the server is busy.
   */
  async add() {
    await expect(this.frame.locator('#OpenIndicatorFloatLyr'), 'EnterpriseOne still loading').toBeHidden({ timeout: 90000 });
    await this.frame.locator('#hc_Add').click();
  }

  /** Waits for a form title such as "Address Book Revision". */
  async form(heading: string, timeout = 60000) {
    await expect(this.frame.getByText(heading, { exact: true }).first(), 'Form ' + heading).toBeVisible({ timeout });
  }

  /** Header control checked by id and title, so a renumbered form fails loudly. */
  field(id: string, title: string) {
    const field = this.frame.locator('#' + id);
    return { field, check: () => expect(field).toHaveAttribute('title', title) };
  }

  async set(id: string, title: string, value: string) {
    const { field, check } = this.field(id, title);
    await check();
    await field.fill(value);
  }

  async value(id: string, title: string) {
    const { field, check } = this.field(id, title);
    await check();
    return (await field.inputValue()).trim();
  }

  /** Editable cell of the grid's entry row, by EnterpriseOne column index. */
  cell(column: number, row = 0): Locator {
    return this.frame.locator(`td[colindex="${column}"] input`).nth(row);
  }

  /** Activates a grid cell, types a value and leaves it with Tab so the row is validated. */
  async setCell(column: number, value: string, row = 0) {
    await this.frame.locator(`td[colindex="${column}"]`).nth(row).click();
    await this.cell(column, row).fill(value);
    await this.cell(column, row).press('Tab');
  }

  /** Opens a tab of the current form, e.g. "Cat Code 1 - 10". */
  async tab(name: string) {
    await this.frame.getByText(name, { exact: true }).first().click();
  }

  /** Error or warning label listed by EnterpriseOne in the form's issue panel. */
  issue(text: string) {
    return this.frame.getByText(text, { exact: true }).first();
  }

  /** "This form has N Errors M Warnings" counts, or null when the form is clean. */
  async issues() {
    const text = await this.frame.locator('body').innerText();
    const match = text.match(/This form has (\d+) Errors? (\d+) Warnings?/);
    return match ? { errors: Number(match[1]), warnings: Number(match[2]) } : null;
  }

  /**
   * Clicks OK. EnterpriseOne shows warnings once and accepts them on the next OK
   * (standard behaviour, e.g. "Review Order Header Data Before Accept").
   * Errors are never bypassed: the assertion fails.
   */
  async submit(leaves?: string) {
    await this.ok.click();
    for (let i = 0; i < 3; i++) {
      if (leaves) {
        const gone = await this.frame.getByText(leaves, { exact: true }).first()
          .waitFor({ state: 'hidden', timeout: 15000 }).then(() => true, () => false);
        if (gone) return;
      } else {
        await this.page.waitForTimeout(4000);
      }
      const issues = await this.issues();
      if (!issues) return;
      expect(issues.errors, 'EnterpriseOne errors after OK').toBe(0);
      test.info().annotations.push({ type: 'observed', description: `Warning accepted with OK (${issues.warnings})` });
      await this.ok.click();
    }
  }

  /** Ticks the selection box of a grid row (cell clicks do not select rows on every form). */
  async pick(row = 0) {
    await this.view.rows.nth(row).locator('input[name="grs0_1"]').check();
  }

  /** Selects a grid row and opens it with Select. */
  async open(row = 0) {
    await this.pick(row);
    await this.frame.locator('#hc_Select').click();
  }

  /** Deletes the selected row, accepting only EnterpriseOne's own delete confirmation. */
  async remove(row = 0) {
    await this.pick(row);
    const confirmed = new Promise<string>(resolve => {
      this.page.once('dialog', async dialog => {
        const message = dialog.message();
        if (message === 'Are you sure that you want to delete the selected item?') await dialog.accept();
        else await dialog.dismiss();
        resolve(message);
      });
    });
    await this.frame.locator('#hc_Delete').click();
    expect(await confirmed).toBe('Are you sure that you want to delete the selected item?');
  }

  /** Opens an entry of the form's Form menu, e.g. "Receipts To Match". */
  async formExit(name: string) {
    await this.frame.locator('#FORM_EXIT_BUTTON').click();
    await this.frame.getByText(name, { exact: true }).first().click();
  }

  /** Leaves a revision form with Cancel (nothing more is saved). */
  async cancel() {
    await this.frame.locator('#hc_Cancel').click();
  }
}
