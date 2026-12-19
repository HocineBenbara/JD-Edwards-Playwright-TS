import { expect, test } from '@playwright/test';
import { Inquiry } from './Inquiry';
import { Entry } from './Entry';
import { QA } from './qa';

/**
 * Address book, customer and supplier masters (P01012, P03013, P04012) as observed
 * on the Steltix demo: Tax ID, Search Type, Business Unit and Category Code 05 are
 * mandatory; Search Type C chains to Customer Master Revision, V does not chain.
 */
export const AB = 'P01012', AB_FORM = 'Work With Addresses';

/**
 * Fills a new Address Book Revision and presses OK.
 * Returns the entry helper: the caller handles the chained form, if any.
 */
export async function addAddress(view: Inquiry, name: string, searchType: 'C' | 'V') {
  const entry = new Entry(view);
  await view.open(AB, AB_FORM);
  await entry.add();
  await entry.form('Address Book Revision');
  await entry.set('C0_28', 'Alpha Name', name);
  await entry.set('C0_34', 'Tax ID', name.replace(/\D/g, '').slice(-10));
  await entry.set('C0_36', 'Search Type', searchType);
  await entry.set('C0_62', 'Business Unit', QA.businessUnit);
  await entry.tab('Cat Code 1 - 10');
  await entry.set('C0_366', 'Category Code 05', QA.categoryCode05);
  await entry.ok.click();
  return entry;
}

/** After OK the form clears and shows the number it has just assigned. */
export async function assignedNumber(entry: Entry) {
  const assigned = entry.field('C0_23', 'Previously Assigned Number').field;
  await expect(assigned, 'Previously Assigned Number').toHaveValue(/^\d+$/, { timeout: 60000 });
  return (await assigned.inputValue()).trim();
}

/** Lists one address on Work With Addresses (every search type); exists=true when it must be there. */
export async function findAddress(view: Inquiry, number: string, exists = false) {
  // Fast Path over a form that is still open shows it without its QBE row: start clean.
  await view.closeAll();
  await view.open(AB, AB_FORM);
  const searchType = new Entry(view).field('C0_54', 'Search Type');
  await searchType.check();
  for (let attempt = 1; attempt <= 3; attempt++) {
    // Right after Fast Path the form may still refresh and reset what was typed.
    await view.e1.page.waitForTimeout(3000);
    await searchType.field.fill('*');
    await searchType.field.press('Tab');
    await view.searchKey(['Address Number', number], exists);
    // The search counts only if both filters were still in place when Find ran.
    if ((await searchType.field.inputValue()).trim() === '*'
      && (await view.qbe('Address Number').inputValue()).trim() === number) return;
    test.info().annotations.push({ type: 'observed', description: 'Address search reset by the form, repeated' });
  }
  throw new Error('Address search filters were reset three times');
}

/**
 * Removes an address created by the test, if it still exists (deleting a supplier
 * master also removes its address on this demo), then checks that it is gone.
 */
export async function removeAddress(view: Inquiry, number: string) {
  await findAddress(view, number);
  await expect.poll(async () => (await view.rows.count()) > 0 || await view.noRecords.isVisible(), { timeout: 35000 }).toBe(true);
  if (await view.rows.count()) {
    await view.expectOnly('Address Number', number);
    await new Entry(view).remove();
    await view.find.click();
  }
  await view.expectNoRecords();
  test.info().annotations.push({ type: 'observed', description: `Address ${number} removed` });
}

/**
 * Saves a revision form opened with Select. Some forms stay open after OK in update
 * mode: they are then left with Cancel once EnterpriseOne has accepted the change.
 */
export async function saveRevision(entry: Entry, list: string) {
  await entry.ok.click();
  // Find exists only on the Work With form; the revision title may stay in the breadcrumb.
  const back = entry.view.find;
  if (!(await back.waitFor({ timeout: 20000 }).then(() => true, () => false))) {
    expect(await entry.issues(), 'No error after OK').toBeNull();
    await entry.cancel();
  }
  await entry.form(list);
}
