import { test, expect, writes } from '../fixtures/jde';
import { Entry } from '../pages/Entry';
import { QA, tag } from '../pages/qa';

/**
 * Sales – P4210 Customer Service Inquiry (TC038–TC042).
 * TC042 creates a QA_AUTO_ sales order and runs only with JDE_ALLOW_MUTATIONS=true.
 */
const APP = 'P4210', FORM = 'Customer Service Inquiry';

test('TC038 – Display sales order lines and statuses', async ({ view }) => {
  await view.open(APP, FORM);
  await view.search();
  const first = view.rows.first();
  for (const column of ['Order Number', 'Last Status', 'Next Status', 'Line Number']) {
    await expect(await view.cell(first, column), column).toHaveText(/\S/);
  }
  test.info().annotations.push({ type: 'observed', description: APP + ' • ' + await view.rows.count() + ' rows loaded' });
});

test('TC039 – Filter sales lines by order number', async ({ view }) => {
  await view.open(APP, FORM);
  await view.search();
  const order = (await (await view.cell(view.rows.first(), 'Order Number')).innerText()).trim();
  // Order Number is a header filter on this form.
  await view.header('C0_9', 'Order Number', order);
  await view.expectOnly('Order Number', order);
});

test('TC040 – Check sales order status codes', async ({ view }) => {
  await view.open(APP, FORM);
  // The default order type filter is SO (sales order).
  await expect(view.frame.locator('#C0_13')).toHaveValue('SO');
  await view.search();
  await view.expectOnly('Or Ty', 'SO');
  // Status codes are three-digit activity codes. A line has no next status only
  // once it is complete, i.e. when its last status is 999.
  const last = await view.column('Last Status');
  const next = await view.column('Next Status');
  expect(last.filter(code => !/^\d{3}$/.test(code)), 'Last Status').toEqual([]);
  const invalid = next.filter((code, i) => !(/^\d{3}$/.test(code) || (code === '' && last[i] === '999')));
  expect(invalid, 'Next Status (blank only after 999)').toEqual([]);
  test.info().annotations.push({ type: 'observed', description: last.map((l, i) => l + '→' + (next[i] || '—')).join(', ') });
});

test('TC041 – Search for an unknown sales order', async ({ view }) => {
  await view.open(APP, FORM);
  await view.header('C0_9', 'Order Number', '99999999');
  await view.expectNoRecords();
});

writes('TC042 – Create a test sales order', async ({ view }) => {
  const reference = tag('SO');
  const entry = new Entry(view);
  const order = await test.step('Enter the sales order header', async () => {
    await view.open(APP, FORM);
    await entry.add();
    await entry.form('Sales Order Header');
    await entry.set('C0_98', 'Branch/Plant', QA.branch);
    await entry.set('C0_458', 'Long Address Number', QA.customer);
    await entry.field('C0_458', 'Long Address Number').field.press('Tab');
    await entry.set('C0_92', 'Customer PO', reference);
    // EnterpriseOne warns "Review Order Header Data Before Accept"; the next OK accepts it.
    await entry.submit('Sales Order Header');
    await entry.form('Sales Order Detail Revisions');
    const number = await entry.value('C0_17', 'Order Number');
    expect(number).toMatch(/^\d+$/);
    return number;
  });
  await test.step('Enter one line and place the order', async () => {
    await entry.setCell(1, '1');            // Quantity Ordered
    await entry.setCell(6, QA.saleItem);    // Item Number
    await entry.ok.click();
    await entry.form('Order Acceptance');
    expect(await entry.value('C0_18', 'Order Number')).toBe(order);
    await view.capture('Order acceptance');
    await entry.frame.locator('#C0_156').click();   // Place Order
    await entry.form('Sales Order Header');
    await entry.cancel();
    await entry.form(FORM);
  });
  await test.step('Find the order in the inquiry', async () => {
    // Fast Path over the open form would show it without its QBE row: start clean.
    await view.closeAll();
    await view.open(APP, FORM);
    // Widen the grid so far columns such as Customer PO are rendered.
    await view.wide();
    await view.searchKey(['Customer PO', reference], true);
    await view.expectOnly('Order Number', order);
    await view.expectOnly('Sold To', QA.customer);
    const status = (await view.column('Last Status')).filter(Boolean);
    expect(status.length).toBeGreaterThan(0);
    status.forEach(s => expect(s).toMatch(/^\d{3}$/));
    await view.normal();
    test.info().annotations.push({ type: 'observed', description: `Sales order ${order} • customer ${QA.customer} • status ${status.join(', ')}` });
  });
});
