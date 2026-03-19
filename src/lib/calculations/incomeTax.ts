// Simplified income tax withholding (源泉徴収税)
// Based on 2024 withholding tax table (源泉徴収税額表 — 月額表, 甲欄)

/**
 * Estimate monthly income tax withholding.
 * This is a simplified approximation using annual income projection.
 * A full implementation should use the official 源泉徴収税額表.
 *
 * Tax brackets (2024):
 *   Up to  1,950,000: 5%
 *   Up to  3,300,000: 10% - 97,500
 *   Up to  6,950,000: 20% - 427,500
 *   Up to  9,000,000: 23% - 636,000
 *   Up to 18,000,000: 33% - 1,536,000
 *   Up to 40,000,000: 40% - 2,796,000
 *   Over  40,000,000: 45% - 4,796,000
 */
export function calcIncomeTax(grossPay: number, socialInsuranceTotal: number): number {
  // Taxable monthly income = gross - social insurance deductions
  const taxableMonthly = Math.max(0, grossPay - socialInsuranceTotal);
  // Annualize
  const annualIncome = taxableMonthly * 12;

  let annualTax: number;

  if (annualIncome <= 1950000) {
    annualTax = annualIncome * 0.05;
  } else if (annualIncome <= 3300000) {
    annualTax = annualIncome * 0.1 - 97500;
  } else if (annualIncome <= 6950000) {
    annualTax = annualIncome * 0.2 - 427500;
  } else if (annualIncome <= 9000000) {
    annualTax = annualIncome * 0.23 - 636000;
  } else if (annualIncome <= 18000000) {
    annualTax = annualIncome * 0.33 - 1536000;
  } else if (annualIncome <= 40000000) {
    annualTax = annualIncome * 0.4 - 2796000;
  } else {
    annualTax = annualIncome * 0.45 - 4796000;
  }

  // 2.1% reconstruction surtax (復興特別所得税)
  annualTax = annualTax * 1.021;

  // Monthly withholding
  return Math.floor(Math.max(0, annualTax / 12));
}
