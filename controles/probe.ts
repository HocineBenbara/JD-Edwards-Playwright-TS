import {test,expect} from '../fixtures/jde';

// Deliberate failure used by TC055: it must leave a red report, a screenshot, a video and a trace.
test('PROBE055 – Trigger an intentional failure', async ({view})=>{
  test.skip(process.env.QA_PROBE !== '1');
  await view.open('P01012','Work With Addresses');
  await view.search();
  await expect(view.rows.first()).toBeVisible();
  expect(true, 'QA_EXPECTED_FAILURE_055').toBe(false);
});
