import { test, expect } from '../fixtures/jde';

/** Items and inventory – P4101 and P41202 (TC023–TC029). Read-only on the shared demo. */
const MASTER = 'P4101', MASTER_FORM = 'Work With Item Master Browse';
const AVAIL = 'P41202', AVAIL_FORM = 'Work With Item Availability';

/** True when an EnterpriseOne error label is visible in the shell or in any frame. */
async function errorShown(page: import('@playwright/test').Page, text: string) {
  const visible = await Promise.all(page.frames().map(frame =>
    frame.getByText(text, { exact: true }).first().isVisible().catch(() => false)));
  return visible.some(Boolean);
}

test('TC023 – Display the item master', async ({ view }) => {
  await view.open(MASTER, MASTER_FORM);
  await view.search();
  const first = view.rows.first();
  await expect(await view.cell(first, 'Item Number')).toHaveText(/\S/);
  await expect(await view.cell(first, 'Description')).toHaveText(/\S/);
});

test('TC024 – Find an item by number', async ({ view }) => {
  await view.open(MASTER, MASTER_FORM);
  await view.search();
  const item = (await (await view.cell(view.rows.first(), 'Item Number')).innerText()).trim();
  await view.filter('Item Number', item);
  await view.expectOnly('Item Number', item);
});

test('TC025 – Search for an unknown item number', async ({ view }) => {
  await view.open(MASTER, MASTER_FORM);
  await view.search();
  await view.filter('Item Number', 'QA_AUTO_' + Date.now());
  await view.expectNoRecords();
});

test('TC026 – Check item availability by location', async ({ view }) => {
  // Take an existing item number from the item master...
  await view.open(MASTER, MASTER_FORM);
  await view.search();
  const key = (await view.rows.first().locator('td').nth(2).innerText()).trim();
  expect(key.length).toBeGreaterThan(0);
  // ...then look up its availability.
  await view.open(AVAIL, AVAIL_FORM);
  const item = view.frame.locator('#C0_17');
  await item.fill(key);
  await view.search();
  await expect(item).toHaveValue(key);
  // Location columns hold text; quantity columns hold numbers.
  for (const label of ['Location', 'Branch/ Plant', 'On Hand', 'Available']) {
    await expect(await view.cell(view.rows.first(), label), label)
      .toHaveText(['On Hand', 'Available'].includes(label) ? /^[\d,.() +\-]+$/ : /\S/);
  }
});

test('TC027 – Reject an availability search without item number', async ({ view }) => {
  await view.open(AVAIL, AVAIL_FORM);
  // Item Number is mandatory: clear it and run Find.
  const item = view.frame.locator('#C0_17');
  await item.clear();
  await view.find.click();
  // The form reports one error and puts the cursor back on the faulty field.
  await expect(view.frame.locator('body')).toContainText(/1 Errors?/i);
  await expect(item).toBeFocused();
  // EnterpriseOne can render the floating error in the shell or the application frame.
  await expect.poll(() => errorShown(view.e1.page, 'Blanks Invalid'), { message: 'Blanks Invalid visible for Item Number' }).toBe(true);
  await expect(view.rows).toHaveCount(0);
  test.info().annotations.push({ type: 'observed', description: 'Blanks Invalid • Item Number • 0 rows' });
});

test('TC028 – Reject an unknown item in availability', async ({ view }) => {
  await view.open(AVAIL, AVAIL_FORM);
  await view.frame.locator('#C0_17').fill('QA_AUTO_999');
  await view.find.click();
  await expect(view.frame.locator('body')).toContainText(/1 Errors?/i);
  await expect.poll(() => errorShown(view.e1.page, 'Item Number Invalid'), { message: 'Item Number Invalid visible' }).toBe(true);
  await expect(view.rows).toHaveCount(0);
  test.info().annotations.push({ type: 'observed', description: 'Item Number Invalid • QA_AUTO_999 • 0 rows' });
});

test('TC029 – Filter items by stocking type', async ({ view }) => {
  await view.open(MASTER, MASTER_FORM);
  await view.search();
  // S = stock item, the most common stocking type on the demo.
  await view.filter('Stocking Type', 'S');
  await view.expectOnly('Stocking Type', 'S');
});
