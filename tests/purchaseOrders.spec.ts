import { test, expect, writes } from '../fixtures/jde';
import { amount } from '../pages/Inquiry';
import { Entry } from '../pages/Entry';
import { createOrder, matchVoucher, openReceipt, receiveOrder, routeToStock } from '../pages/PurchaseOrders';
import { S } from '../pages/selectors';
import { QA, tag } from '../pages/qa';

/** Purchasing – P4310 and P4312 (TC030–TC037).
 * TC036 and TC037 create QA_AUTO_ orders and run only with JDE_ALLOW_MUTATIONS=true. */
const APP = 'P4310', FORM = 'Work With Order Headers';

test('TC030 – Open the purchase order inquiry with Fast Path', async ({ e1 }) => {
  await test.step('Sign in to EnterpriseOne', () => e1.login());
  // openApp resubmits Fast Path if the home page swallows the first command.
  await test.step('Open P4310 with Fast Path', () => e1.openApp(APP));
  await test.step('Check the order search form', async () => {
    // W4310I is the "Work With Order Headers" search form.
    await expect(e1.app.locator('body')).toContainText('P4310_W4310I');
    await expect(e1.app.getByText(FORM, { exact: true }).first()).toBeVisible();
    await expect(e1.app.locator(S.toolbar.find)).toBeVisible();
  });
});

test('TC031 – Display purchase order headers', async ({ view }) => {
  await view.open(APP, FORM);
  await view.search();
  const first = view.rows.first();
  await expect(await view.cell(first, 'Order Number')).toHaveText(/^\d+$/);
  await expect(await view.cell(first, 'Supplier Number')).toHaveText(/^\d+$/);
});

test('TC032 – Compare the order list with the order header form', async ({ view }) => {
  await view.open(APP, FORM);
  await view.search();
  // Read the order and supplier numbers of the first header row.
  const first = view.rows.first();
  const order = (await (await view.cell(first, 'Order Number')).innerText()).trim();
  const supplier = (await (await view.cell(first, 'Supplier Number')).innerText()).trim();
  expect(order).toMatch(/^\d+$/);
  // Select opens the Order Header revision form of the selected order.
  // Nothing is saved: the fixture leaves the form with Cancel.
  await view.selectFirst();
  await expect(view.frame.getByText('Order Header', { exact: true }).first()).toBeVisible();
  // The form shows the same order (read-only key) and the same supplier.
  const number = view.frame.locator('#C0_24');
  await expect(number).toHaveAttribute('title', 'Order Number');
  await expect(number).toHaveValue(order);
  expect(await number.evaluate(el => (el as HTMLInputElement).readOnly)).toBe(true);
  const supplierField = view.frame.locator('#C0_237');
  await expect(supplierField).toHaveAttribute('title', 'Supplier');
  await expect(supplierField).toHaveValue(supplier);
});

test('TC033 – Filter purchase orders by supplier', async ({ view }) => {
  await view.open(APP, FORM);
  await view.search();
  // JDE can replace the first row while the header grid is loading.
  let supplier = '';
  await expect.poll(async () => {
    supplier = (await view.column('Supplier Number')).find(value => /^\d+$/.test(value)) ?? '';
    return supplier;
  }, { timeout: 35000, message: 'A supplier number in the purchase order grid' }).toMatch(/^\d+$/);
  // Supplier is a header filter on this form.
  await view.header('C0_113', 'Supplier', supplier);
  await view.expectOnly('Supplier Number', supplier);
});

test('TC034 – Search for an unknown purchase order', async ({ view }) => {
  await view.open(APP, FORM);
  await view.header('C0_73', 'Order Number', '99999999');
  await view.expectNoRecords();
});

test('TC035 – Check the receipt search fields', async ({ view }) => {
  await view.open('P4312', 'Work With Purchase Orders to Receive');
  // The receipt search form exposes editable Order Number and Item Number filters.
  for (const [selector, name] of [['#C0_7', 'Order Number'], ['#C0_20', 'Item Number']]) {
    const field = view.frame.locator(selector);
    await expect(field).toHaveAttribute('title', name);
    await expect(field).toBeEditable();
  }
});

// TC036 runs the whole Procure-to-Pay chain on real documents; each step checks
// the number EnterpriseOne assigns before the next step uses it.
writes('TC036 – Procure-to-Pay: purchase order to voucher', async ({ view }) => {
  const invoice = tag('INV');
  const order = await test.step('P2P-01 – Create the purchase order', () => createOrder(view, tag('PO')));
  const { amount: total } = await test.step('P2P-02 – Receive the purchase order', async () => {
    const received = await receiveOrder(view, order);
    await routeToStock(view, order);
    return received;
  });
  const voucher = await test.step('P2P-03 – Match the invoice to the receipt', () => matchVoucher(view, order, invoice, total));
  await test.step('P2P-04 – Find the voucher in the supplier ledger', async () => {
    await view.open('P0411', 'Supplier Ledger Inquiry');
    await view.wide();
    await view.header('C0_255', 'Supplier Number', QA.supplier);
    await view.filter('Document Number', voucher);
    await view.expectOnly('Document Number', voucher);
    await view.expectOnly('Supplier Number', QA.supplier);
    // Read the amount on the voucher's own rows (the grid may add a total row).
    const documents = await view.column('Document Number');
    const gross = (await view.column('Gross Amount')).filter((_, i) => documents[i] === voucher).map(amount);
    expect(gross, 'Voucher gross amount').toEqual([amount(total)]);
    const types = (await view.column('Doc Type')).filter((_, i) => documents[i] === voucher);
    expect(types, 'Voucher document type').toEqual(['PV']);
    await view.normal();
  });
});

// TC037 receives more than ordered with the amount left blank, so EnterpriseOne
// prices the extra quantity and applies the receipt tolerance.
writes('TC037 – Check over-receipt tolerance', async ({ view }) => {
  // The item must have a receipt tolerance: see QA.toleranceItem.
  const order = await test.step('Create a purchase order for one unit', () => createOrder(view, tag('PO'), '1', QA.toleranceItem));
  const entry = await test.step('Open its receipt', () => openReceipt(view, order));
  await test.step('Receive five units: the tolerance rejects it', async () => {
    await entry.setCell(0, '1');     // Rec Opt 1 = receive
    await entry.setCell(3, '5');     // Quantity
    await entry.setCell(20, '');     // Amount recalculated from the unit cost
    await entry.ok.click();
    await expect(entry.issue('Value Exceeds Tolerance')).toBeVisible({ timeout: 30000 });
    await entry.form('Purchase Order Receipts');
    await view.capture('Over-receipt rejected');
    await entry.cancel();
    await entry.form('Work With Purchase Orders to Receive');
  });
  await test.step('The order is still open for receipt', async () => {
    await new Entry(view).set('C0_7', 'Order Number', order);
    await view.search();
    await view.expectOnly('Order Number', order);
  });
});
