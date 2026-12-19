import { test, expect, writes } from '../fixtures/jde';
import { Entry } from '../pages/Entry';
import { QA, tag, e1Date } from '../pages/qa';
import { amount } from '../pages/Inquiry';

/**
 * Accounting – P0411 Supplier Ledger Inquiry and P03B2002 Customer Ledger Inquiry
 * (TC043–TC050).
 * TC050 enters a QA_AUTO_ invoice and runs only with JDE_ALLOW_MUTATIONS=true.
 */
const AP = 'P0411', AP_FORM = 'Supplier Ledger Inquiry';
const AR = 'P03B2002', AR_FORM = 'Work with Customer Ledger Inquiry';
const NUMBER = /^[\d,.() +\-]+$/;

test('TC043 – Display the supplier ledger', async ({ view }) => {
  await view.open(AP, AP_FORM);
  await view.search();
  const first = view.rows.first();
  await expect(await view.cell(first, 'Document Number')).toHaveText(/\S/);
  await expect(await view.cell(first, 'Pay Stat')).toHaveText(/\S/);
  // Amount columns hold numbers when they are filled.
  for (const column of ['Gross Amount', 'Open Amount']) {
    const values = (await view.column(column)).filter(Boolean);
    expect(values.filter(v => !NUMBER.test(v)), column).toEqual([]);
  }
  await expect(await view.cell(first, 'Gross Amount')).toHaveText(NUMBER);
});

test('TC044 – Check open and gross amounts on vouchers', async ({ view }) => {
  await view.open(AP, AP_FORM);
  await view.search();
  const gross = (await view.column('Gross Amount')).map(amount);
  const open = (await view.column('Open Amount')).map(amount);
  const status = await view.column('Pay Stat');
  // The open amount never exceeds the gross amount, and a paid voucher has nothing open.
  gross.forEach((g, i) => {
    expect(Math.abs(open[i]), 'Row ' + (i + 1) + ' open ≤ gross').toBeLessThanOrEqual(Math.abs(g) + 0.005);
    if (status[i] === 'P') expect(open[i], 'Row ' + (i + 1) + ' paid in full').toBe(0);
  });
  test.info().annotations.push({ type: 'observed', description: gross.length + ' vouchers checked' });
});

test('TC045 – Filter the supplier ledger by supplier', async ({ view }) => {
  await view.open(AP, AP_FORM);
  // Supplier Number is column 14: widen the grid so its cells are rendered.
  await view.wide();
  await view.search();
  const supplier = (await (await view.cell(view.rows.first(), 'Supplier Number')).innerText()).trim();
  expect(supplier).toMatch(/^\d+$/);
  await view.header('C0_255', 'Supplier Number', supplier);
  await view.expectOnly('Supplier Number', supplier);
  // The result is checked: show it again at the normal, readable size.
  await view.normal();
});

test('TC046 – Display the customer ledger', async ({ view }) => {
  await view.open(AR, AR_FORM);
  await view.search();
  const first = view.rows.first();
  await expect(await view.cell(first, 'Document Number')).toHaveText(/\S/);
  for (const column of ['Gross Amount', 'Open Amount']) {
    const values = (await view.column(column)).filter(Boolean);
    expect(values.filter(v => !NUMBER.test(v)), column).toEqual([]);
  }
  await expect(await view.cell(first, 'Gross Amount')).toHaveText(NUMBER);
});

test('TC047 – Check open and gross amounts on invoices', async ({ view }) => {
  await view.open(AR, AR_FORM);
  await view.search();
  const gross = (await view.column('Gross Amount')).map(amount);
  const open = (await view.column('Open Amount')).map(amount);
  gross.forEach((g, i) => {
    expect(Math.abs(open[i]), 'Row ' + (i + 1) + ' open ≤ gross').toBeLessThanOrEqual(Math.abs(g) + 0.005);
  });
  test.info().annotations.push({ type: 'observed', description: gross.length + ' invoices checked' });
});

test('TC048 – Filter the customer ledger by customer', async ({ view }) => {
  await view.open(AR, AR_FORM);
  // Customer Number is column 31: widen the grid so its cells are rendered.
  await view.wide();
  await view.search();
  const customer = (await (await view.cell(view.rows.first(), 'Customer Number')).innerText()).trim();
  expect(customer).toMatch(/^\d+$/);
  await view.header('C0_289', 'LongAddressNumber', customer);
  await view.expectOnly('Customer Number', customer);
  // The result is checked: show it again at the normal, readable size.
  await view.normal();
});

test('TC049 – Search for an unknown voucher number', async ({ view }) => {
  await view.open(AP, AP_FORM);
  await view.search();
  await view.filter('Document Number', '99999999');
  await view.expectNoRecords();
});

writes('TC050 – Create a test invoice', async ({ view }) => {
  const remark = tag('AR');
  const entry = new Entry(view);
  await test.step('Enter the invoice header and one pay item', async () => {
    await view.open(AR, AR_FORM);
    await entry.add();
    await entry.form('Standard Invoice Entry');
    await entry.set('C0_347', 'Customer', QA.customer);
    await entry.field('C0_347', 'Customer').field.press('Tab');
    await entry.set('C0_153', 'Company', QA.company);
    // Without both dates EnterpriseOne answers "Fiscal Year Not Set Up".
    const today = e1Date(new Date());
    await entry.set('C0_42', 'Invoice Date', today);
    await entry.set('C0_44', 'G/L Date', today);
    await entry.setCell(3, remark);    // Remark
    await entry.setCell(2, '100');     // Gross Amount
    await entry.submit('Standard Invoice Entry');
  });
  await test.step('Distribute the amount to the revenue account', async () => {
    await entry.form('G/L Distribution');
    await entry.setCell(0, QA.revenueAccount);
    await expect(entry.cell(2)).toHaveValue('100.00-');
    await entry.submit('G/L Distribution');
    // The entry form comes back empty, ready for the next invoice.
    await entry.form('Standard Invoice Entry');
    await entry.cancel();
    await entry.form(AR_FORM);
  });
  await test.step('Find the invoice in the customer ledger', async () => {
    // Fast Path over the open form would show it without its QBE row: start clean.
    await view.closeAll();
    await view.open(AR, AR_FORM);
    // Remark is column 30: widen the grid so its cells are rendered.
    await view.wide();
    await view.searchKey(['Remark', remark], true);
    await view.expectOnly('Remark', remark);
    // Read the invoice's own rows (the grid adds a total row without a document number).
    const documents = await view.column('Document Number');
    const mine = (name: string) => view.column(name).then(values => values.filter((_, i) => documents[i]));
    expect(await mine('Gross Amount'), 'Invoice gross amount').toEqual(['100.00']);
    expect(await mine('Doc Type'), 'Invoice document type').toEqual(['RI']);
    expect(await mine('Customer Number'), 'Invoice customer').toEqual([QA.customer]);
    const number = documents.filter(Boolean);
    expect(number).toHaveLength(1);
    await view.normal();
    test.info().annotations.push({ type: 'observed', description: `Invoice ${number[0]} • customer ${QA.customer} • 100.00` });
  });
});
