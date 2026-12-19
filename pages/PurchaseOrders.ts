import { expect, test } from '@playwright/test';
import { Inquiry } from './Inquiry';
import { Entry } from './Entry';
import { QA, nextWorkday } from './qa';

/**
 * Procure-to-Pay flow as observed on the Steltix demo (JDV920):
 * P4310 order entry (header, then detail) → P4312 receipt → P43250 receipt
 * routing (TRAN → STK) → P4314 voucher match → P0411 supplier ledger.
 */

/** Creates a purchase order with one stock line and returns its number. */
export async function createOrder(view: Inquiry, description: string, quantity = '1', item = QA.item) {
  const entry = new Entry(view);
  await view.open('P4310', 'Work With Order Headers');
  await entry.add();
  await entry.form('Order Header');
  await entry.set('C0_34', 'Branch/Plant', QA.branch);
  await entry.set('C0_237', 'Supplier', QA.supplier);
  await entry.field('C0_237', 'Supplier').field.press('Tab');
  await entry.set('C0_207', 'Description', description);
  // The order date defaults to today; a weekend date only raises a work-day warning.
  const date = nextWorkday();
  await entry.set('C0_16', 'Order Date', date);
  await entry.set('C0_231', 'Requested', date);
  await entry.set('C0_233', 'Promised Delivery', date);
  await entry.submit('Order Header');
  // The header is written only when the detail is accepted.
  await entry.form('Order Detail');
  const order = await entry.value('C0_22', 'Order Number');
  expect(order).toMatch(/^\d+$/);
  await entry.setCell(1, item);          // Item Number
  await entry.setCell(3, quantity);      // Quantity Ordered
  await entry.submit('Order Detail');
  await entry.form('Order Header');
  await entry.cancel();
  await entry.form('Work With Order Headers');
  test.info().annotations.push({ type: 'observed', description: `Purchase order ${order} • ${QA.branch} • supplier ${QA.supplier} • item ${item} × ${quantity}` });
  return order;
}

/**
 * Index of the only grid row of our order. Order numbers are unique per document
 * company only: another user's order with the same number (other company, supplier
 * or branch) must never be selected.
 */
async function ourRow(view: Inquiry, order: string) {
  const mine = (text: string) => {
    const words = text.split(/\s+/);
    return words.includes(order) && words.includes(QA.company) && words.includes(QA.supplier) && words.includes(QA.branch);
  };
  let index = -1;
  await expect.poll(async () => {
    const texts = await view.rows.allInnerTexts();
    const hits = texts.map((t, i) => (mine(t) ? i : -1)).filter(i => i >= 0);
    index = hits.length === 1 ? hits[0] : -1;
    return hits.length;
  }, { message: `One row of order ${order} (${QA.company}, ${QA.supplier}, ${QA.branch})`, timeout: 35000 }).toBe(1);
  return index;
}

/** Opens the receipt form (P4312) of an order and returns the entry helper. */
export async function openReceipt(view: Inquiry, order: string) {
  const entry = new Entry(view);
  await view.open('P4312', 'Work With Purchase Orders to Receive');
  await entry.set('C0_7', 'Order Number', order);
  await view.search();
  await entry.open(await ourRow(view, order));
  await entry.form('Purchase Order Receipts');
  expect(await entry.value('C0_7', 'Order Number')).toBe(order);
  return entry;
}

/** Receives the full open quantity of the first line and returns the receipt amount. */
export async function receiveOrder(view: Inquiry, order: string) {
  const entry = await openReceipt(view, order);
  const amount = (await entry.cell(20).inputValue()).trim();   // Amount
  await entry.setCell(0, '1');                                // Rec Opt 1 = receive
  await entry.submit('Purchase Order Receipts');
  const costs = entry.frame.getByText('Landed Cost Selection', { exact: true }).first();
  const orders = entry.frame.getByText('Work With Purchase Orders to Receive', { exact: true }).first();
  await expect(costs.or(orders).first()).toBeVisible({ timeout: 60000 });
  if (await costs.isVisible()) {
    await expect(view.noRecords).toBeVisible({ timeout: 15000 });
    await expect(view.rows, 'Landed costs require manual review').toHaveCount(0);
    await entry.ok.click();
  }
  await entry.form('Work With Purchase Orders to Receive');
  const receipt = await entry.value('C0_97', 'Receipt Document');
  expect(receipt).toMatch(/^\d+$/);
  test.info().annotations.push({ type: 'observed', description: `Receipt ${receipt} • amount ${amount}` });
  return { receipt, amount };
}

/**
 * Items of branch M30 enter receipt routing at TRAN ("Notified In Transit").
 * Moving them to STK ("Receipt to Stock", payable) makes the receipt matchable.
 */
export async function routeToStock(view: Inquiry, order: string) {
  const entry = new Entry(view);
  await view.open('P43250', 'Work With Routing Statuses');
  await entry.set('C0_65', 'Order Number', order);
  await view.find.click();
  const row = await ourRow(view, order);
  if (!(await view.rows.nth(row).innerText()).includes('TRAN')) {
    test.info().annotations.push({ type: 'observed', description: 'No receipt routing step to move' });
    return;
  }
  await entry.open(row);
  await entry.form('Receipt Routing Movement');
  expect(await entry.value('C0_7', 'Order Number')).toBe(order);
  await entry.setCell(0, '1');      // OP 1 = move this line
  await entry.setCell(7, 'STK');    // Move Oper
  await entry.submit('Receipt Routing Movement');
  await entry.form('Work With Routing Statuses');
  await view.find.click();
  await expect(view.rows.nth(await ourRow(view, order))).toContainText('Receipt to Stock');
}

/** Matches a supplier invoice to the receipt (P4314) and returns the voucher number. */
export async function matchVoucher(view: Inquiry, order: string, invoice: string, amount: string) {
  const entry = new Entry(view);
  // The default P4314 version is progress payments: open the Voucher Match form of ZJDE0001.
  await view.e1.openApp('P4314|W4314A|ZJDE0001', 3, 'P4314_W4314A');
  await entry.form('Voucher Match');
  await entry.set('C0_488', 'DOCO..Order Number', order);
  await entry.set('C0_630', 'Long Address Number_ALKY', QA.supplier);
  await entry.field('C0_630', 'Long Address Number_ALKY').field.press('Tab');
  await entry.set('C0_54', 'VINV..Invoice Number', invoice);
  await entry.set('C0_78', 'CO..Company', QA.company);
  await entry.set('C0_56', 'AG..Gross Amount', amount);
  await entry.field('C0_56', 'AG..Gross Amount').field.press('Tab');
  await entry.formExit('Receipts To Match');
  await entry.form('Select Receipts to Match');
  await view.find.click();
  await expect(view.rows.first()).toContainText(order);
  await expect(view.rows).toHaveCount(1);
  await entry.pick();
  await entry.submit('Select Receipts to Match');
  await entry.form('Voucher Match');
  const voucher = await entry.value('C0_68', 'DCO..Document Number');
  expect(voucher).toMatch(/^\d+$/);
  await entry.submit('Voucher Match');
  test.info().annotations.push({ type: 'observed', description: `Voucher ${voucher} • invoice ${invoice} • ${amount}` });
  return voucher;
}
