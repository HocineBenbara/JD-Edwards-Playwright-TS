import { test, expect, writes } from '../fixtures/jde';
import { Entry } from '../pages/Entry';
import { addAddress, assignedNumber, findAddress, removeAddress, saveRevision } from '../pages/AddressBook';
import { tag } from '../pages/qa';

/** Address Book – P01012 Work With Addresses (TC007–TC012).
 * TC012 writes QA_AUTO_ data and removes it (JDE_ALLOW_MUTATIONS=true). */
const APP = 'P01012', FORM = 'Work With Addresses';

test('TC007 – Display the address book and filter by number', async ({ view }) => {
  await view.open(APP, FORM);
  await view.search();
  // Number and name are filled on the first loaded row.
  const first = view.rows.first();
  await expect(await view.cell(first, 'Address Number')).toHaveText(/^\d+$/);
  await expect(await view.cell(first, 'Alpha Name')).toHaveText(/\S/);
  // Filtering on that number returns exactly that record.
  await test.step('Filter by number and check the match', () => view.filterAddress());
  await expect(view.rows).toHaveCount(1);
});

test('TC008 – Search for a unique name with no result', async ({ view }) => {
  await view.open(APP, FORM);
  await view.search();
  // A timestamped QA_AUTO_ name cannot exist, so the grid must be empty.
  await view.filter('Alpha Name', 'QA_AUTO_' + Date.now());
  await view.expectNoRecords();
});

test('TC009 – Load the next page of addresses', async ({ view }) => {
  await view.open(APP, FORM);
  await view.search();
  const first = view.rows.first().locator('td').nth(2);
  const before = await first.innerText();
  const count = await view.rows.count();
  // Next appends the following page below the current rows.
  await view.frame.locator('img[title="Next"]').first().click();
  await expect.poll(() => view.rows.count()).toBeGreaterThan(count);
  // The first row is unchanged and the first appended row holds an address number.
  await expect(first).toHaveText(before);
  await expect(view.rows.nth(count).locator('td').nth(2)).toHaveText(/\d/);
});

test('TC010 – Display address details', async ({ view }) => {
  await view.open(APP, FORM);
  // The Display Address option adds address columns to the grid.
  const display = view.frame.locator('#C0_63');
  await expect(display).toHaveAttribute('title', 'Display Address');
  await display.check();
  await view.search();
  await expect(display).toBeChecked();
  expect(await view.titles()).toEqual(expect.arrayContaining(['Address Line 1', 'City']));
  await expect(view.rows.first().locator('td').nth(3)).toHaveText(/\S/);
});

test('TC011 – Filter the address book by search type', async ({ view }) => {
  await view.open(APP, FORM);
  // Search Type is a header filter: V selects supplier addresses.
  await view.header('C0_54', 'Search Type', 'V');
  await view.expectOnly('Sch Typ', 'V');
});

writes('TC012 – Create and update a QA address', async ({ view }) => {
  const name = tag('AB');
  const entry = new Entry(view);
  const number = await test.step('Create the address', async () => {
    await addAddress(view, name, 'V');
    const assigned = await assignedNumber(entry);
    await entry.cancel();
    await entry.form(FORM);
    return assigned;
  });
  try {
    await test.step('Find the new address', async () => {
      await findAddress(view, number, true);
      await view.expectOnly('Address Number', number);
      await view.expectOnly('Alpha Name', name);
    });
    await test.step('Rename it and save', async () => {
      await entry.open();
      await entry.form('Address Book Revision');
      await entry.set('C0_28', 'Alpha Name', name + '_UPD');
      await saveRevision(entry, FORM);
    });
    await test.step('Check the new name', async () => {
      await findAddress(view, number, true);
      await view.expectOnly('Alpha Name', name + '_UPD');
    });
  } finally {
    // Cleanup of the record created by this test only.
    await test.step('Delete the QA address', async () => {
      await view.closeAll();
      await removeAddress(view, number);
    });
  }
});
