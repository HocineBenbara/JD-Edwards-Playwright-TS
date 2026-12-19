/**
 * Reference data for the write scenarios (TC012, TC017, TC021, TC022, TC036, TC037, TC042, TC050).
 * Every default below was read on the Steltix EnterpriseOne demo (JDV920) before use:
 * existing addresses, orders and invoices use the same branch, supplier, items and account.
 * The .env file can override them for another environment.
 */
const pick = (name: string, fallback: string) => process.env[name]?.trim() || fallback;

export const QA = {
  /** Business Unit of existing address book records (P01012). */
  businessUnit: pick('JDE_QA_BUSINESS_UNIT', '1'),
  /** Category Code 05 is mandatory on P01012; 741 ("Custom") is used by existing addresses. */
  categoryCode05: pick('JDE_QA_CATEGORY_05', '741'),
  /** Branch M30, supplier 4343 (Parts Emporium) and item 230 appear on receivable orders (P4312). */
  branch: pick('JDE_BRANCH', 'M30'),
  supplier: pick('JDE_SUPPLIER', '4343'),
  item: pick('JDE_ITEM', '230'),
  /**
   * Item 210 has a receipt tolerance in branch M30 ("Value Exceeds Tolerance" on an
   * over-receipt); item 230 has none and accepts any receipt quantity.
   */
  toleranceItem: pick('JDE_QA_TOLERANCE_ITEM', '210'),
  /** Company of the orders, receipts and vouchers in branch M30. */
  company: pick('JDE_QA_COMPANY', '00200'),
  /** Customer 1001 (AB Common) buys item 1001 on existing sales orders (P4210). */
  customer: pick('JDE_QA_CUSTOMER', '1001'),
  saleItem: pick('JDE_QA_SALE_ITEM', '1001'),
  /** Revenue account of existing A/R invoices in company 00200 (G/L Distribution). */
  revenueAccount: pick('JDE_QA_REVENUE_ACCOUNT', '27.5010'),
  /** Absent from the address book: TC022 checks this before using it. */
  unknownSupplier: pick('JDE_QA_UNKNOWN_SUPPLIER', '99999998'),
};

/** Unique QA_AUTO_ tag for one test, e.g. QA_AUTO_PO_1218203512. */
export function tag(kind: string) {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `QA_AUTO_${kind}_${p(d.getMonth() + 1)}${p(d.getDate())}${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
}

/** EnterpriseOne date (MM/DD/YYYY). */
export function e1Date(d: Date) {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${p(d.getMonth() + 1)}/${p(d.getDate())}/${d.getFullYear()}`;
}

/**
 * Next Monday-to-Friday date. P4310 warns "Requested Date Is Not a Work Day"
 * when the default order date falls on a weekend.
 */
export function nextWorkday(from = new Date()) {
  const d = new Date(from);
  do d.setDate(d.getDate() + 1); while (d.getDay() === 0 || d.getDay() === 6);
  return e1Date(d);
}
