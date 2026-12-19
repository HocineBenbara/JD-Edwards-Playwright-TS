import { test, expect, writes } from '../fixtures/jde';
import { Entry } from '../pages/Entry';
import { addAddress, assignedNumber, removeAddress, saveRevision } from '../pages/AddressBook';
import { tag } from '../pages/qa';

/** Customers – P03013 Work With Customer Master (TC013–TC017).
 * TC017 writes QA_AUTO_ data and removes it (JDE_ALLOW_MUTATIONS=true). */
const APP = 'P03013', FORM = 'Work With Customer Master';

test('TC013 – Display the customer master and filter by number', async ({ view }) => {
  await view.open(APP, FORM);
  await view.search();
  const first = view.rows.first();
  await expect(await view.cell(first, 'Address Number')).toHaveText(/^\d+$/);
  await expect(await view.cell(first, 'Alpha Name')).toHaveText(/\S/);
  // A customer can have one row per company: every remaining row carries the number.
  await test.step('Filter by number and check the match', () => view.filterAddress());
});

test('TC014 – Filter customers by alpha name', async ({ view }) => {
  await view.open(APP, FORM);
  await view.search();
  // Take a real name from the grid, then filter on it.
  const name = (await (await view.cell(view.rows.first(), 'Alpha Name')).innerText()).trim();
  expect(name).not.toBe('');
  // QBE wildcards: stored names can carry leading characters the grid does not show.
  await view.filter('Alpha Name', '*' + name + '*');
  await view.expectContains('Alpha Name', name);
});

test('TC015 – Search for an unknown customer number', async ({ view }) => {
  await view.open(APP, FORM);
  await view.search();
  await view.filter('Address Number', '99999999');
  await view.expectNoRecords();
});

test('TC016 – Open the customer master revision without saving', async ({ view }) => {
  await view.open(APP, FORM);
  await view.search();
  const number = (await (await view.cell(view.rows.first(), 'Address Number')).innerText()).trim();
  await view.selectFirst();
  // The revision form shows the same customer, with the key field read-only.
  await expect(view.frame.getByText('Customer Master Revision', { exact: true }).first()).toBeVisible();
  const key = view.frame.locator('#C0_14');
  await expect(key).toHaveValue(number);
  expect(await key.evaluate(el => (el as HTMLInputElement).readOnly)).toBe(true);
  // Cancel leaves without saving and returns to the search form.
  await view.cancel(FORM);
});

writes('TC017 – Create and update a QA customer', async ({ view }) => {
  const name = tag('CU');
  const entry = new Entry(view);
  const number = await test.step('Create the address with Search Type C', async () => {
    await addAddress(view, name, 'C');
    // Search Type C chains to the customer master of the new address.
    await entry.form('Customer Master Revision');
    const customer = await entry.value('C0_14', 'Customer  Number');
    expect(customer).toMatch(/^\d+$/);
    await entry.submit('Customer Master Revision');
    await entry.form('Address Book Revision');
    await expect(entry.field('C0_23', 'Previously Assigned Number').field).toHaveValue(customer, { timeout: 60000 });
    expect(await assignedNumber(entry)).toBe(customer);
    await entry.cancel();
    return customer;
  });
  const findCustomer = async () => {
    await view.closeAll();
    await view.open(APP, FORM);
    await view.searchKey(['Address Number', number], true);
    await view.expectOnly('Address Number', number);
  };
  const hold = entry.field('C0_51', 'Hold Invoices');
  try {
    await test.step('Find the customer and set Hold Invoices', async () => {
      await findCustomer();
      await entry.open();
      await entry.form('Customer Master Revision');
      await hold.check();
      await hold.field.check();
      await saveRevision(entry, FORM);
    });
    await test.step('Reopen the customer and check Hold Invoices', async () => {
      await findCustomer();
      await entry.open();
      await entry.form('Customer Master Revision');
      await expect(hold.field).toBeChecked();
      await entry.cancel();
      await entry.form(FORM);
    });
  } finally {
    await test.step('Delete the QA customer and its address', async () => {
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
