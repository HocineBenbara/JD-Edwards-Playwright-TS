import { test, expect, writes } from '../fixtures/jde';
import { Entry } from '../pages/Entry';
import { addAddress, assignedNumber, findAddress, removeAddress, saveRevision } from '../pages/AddressBook';
import { QA, tag } from '../pages/qa';

/** Suppliers – P04012 Work With Supplier Master (TC018–TC022).
 * TC021 and TC022 run only with JDE_ALLOW_MUTATIONS=true; TC021 removes its QA_AUTO_ data. */
const APP = 'P04012', FORM = 'Work With Supplier Master';

test('TC018 – Display the supplier master and filter by number', async ({ view }) => {
  await view.open(APP, FORM);
  await view.search();
  const first = view.rows.first();
  await expect(await view.cell(first, 'Address Number')).toHaveText(/^\d+$/);
  await expect(await view.cell(first, 'Alpha Name')).toHaveText(/\S/);
  await test.step('Filter by number and check the match', () => view.filterAddress());
  await expect(view.rows).toHaveCount(1);
});

test('TC019 – Filter suppliers by alpha name', async ({ view }) => {
  await view.open(APP, FORM);
  await view.search();
  const name = (await (await view.cell(view.rows.first(), 'Alpha Name')).innerText()).trim();
  expect(name).not.toBe('');
  // QBE wildcards: stored names can carry leading characters the grid does not show.
  await view.filter('Alpha Name', '*' + name + '*');
  await view.expectContains('Alpha Name', name);
  // The form is restricted to supplier addresses (search type V).
  await view.expectOnly('Sch Typ', 'V');
});

test('TC020 – Open the supplier master revision without saving', async ({ view }) => {
  await view.open(APP, FORM);
  await view.search();
  const number = (await (await view.cell(view.rows.first(), 'Address Number')).innerText()).trim();
  await view.selectFirst();
  await expect(view.frame.getByText('Supplier Master Revision', { exact: true }).first()).toBeVisible();
  const key = view.frame.locator('#C0_14');
  await expect(key).toHaveValue(number);
  expect(await key.evaluate(el => (el as HTMLInputElement).readOnly)).toBe(true);
  // Cancel leaves without saving.
  await view.cancel(FORM);
});

writes('TC021 – Create and update a QA supplier', async ({ view }) => {
  const name = tag('SU');
  const entry = new Entry(view);
  const number = await test.step('Create the address with Search Type V', async () => {
    await addAddress(view, name, 'V');
    const assigned = await assignedNumber(entry);
    await entry.cancel();
    return assigned;
  });
  const findSupplier = async () => {
    await view.closeAll();
    await view.open(APP, FORM);
    await view.searchKey(['Address Number', number], true);
    await view.expectOnly('Address Number', number);
  };
  const holdPayment = entry.field('C0_48', 'Hold Payment');
  try {
    await test.step('Create the supplier master of the address', async () => {
      await view.open(APP, FORM);
      await entry.add();
      await entry.form('Supplier Master Revision');
      await entry.set('C0_14', 'Address Number', number);
      await entry.field('C0_14', 'Address Number').field.press('Tab');
      await entry.ok.click();
      await expect(entry.field('C0_18', 'Number Assigned').field).toHaveValue(number, { timeout: 60000 });
      expect(await entry.issues(), 'No error after OK').toBeNull();
      await entry.cancel();
      await entry.form(FORM);
    });
    await test.step('Put the supplier on payment hold', async () => {
      await findSupplier();
      await entry.open();
      await entry.form('Supplier Master Revision');
      await holdPayment.check();
      await holdPayment.field.fill('Y');
      await saveRevision(entry, FORM);
    });
    await test.step('Reopen the supplier and check the hold', async () => {
      await findSupplier();
      await entry.open();
      await entry.form('Supplier Master Revision');
      await expect(holdPayment.field).toHaveValue('Y');
      await entry.cancel();
      await entry.form(FORM);
    });
  } finally {
    await test.step('Delete the QA supplier and its address', async () => {
      await view.closeAll();
      await view.open(APP, FORM);
      await view.searchKey(['Address Number', number]);
      await expect.poll(async () => (await view.rows.count()) > 0 || await view.noRecords.isVisible(), { timeout: 35000 }).toBe(true);
      if (await view.rows.count()) {
        await view.expectOnly('Address Number', number);
        await entry.remove();
      }
      await removeAddress(view, number);
    });
  }
});

writes('TC022 – Reject an unknown supplier on a purchase order', async ({ view }) => {
  const entry = new Entry(view);
  const unknown = QA.unknownSupplier;
  await test.step('Check that the supplier number does not exist', async () => {
    await findAddress(view, unknown);
    await view.expectNoRecords();
  });
  await test.step('Enter it on a new purchase order', async () => {
    await view.open('P4310', 'Work With Order Headers');
    await entry.add();
    await entry.form('Order Header');
    await entry.set('C0_34', 'Branch/Plant', QA.branch);
    await entry.set('C0_237', 'Supplier', unknown);
    await entry.field('C0_237', 'Supplier').field.press('Tab');
    await expect(entry.issue('Invalid Long Address Number')).toBeVisible({ timeout: 30000 });
  });
  await test.step('OK is refused and nothing is saved', async () => {
    await entry.ok.click();
    await expect(entry.issue('Invalid Long Address Number')).toBeVisible({ timeout: 30000 });
    await expect.poll(async () => (await entry.issues())?.errors ?? 0).toBeGreaterThan(0);
    // Still on the header: the order is written only when its detail is accepted.
    await expect(entry.frame.locator('#C0_237')).toBeVisible();
    await view.capture('Unknown supplier rejected');
    await entry.cancel();
    await entry.form('Work With Order Headers');
  });
});
