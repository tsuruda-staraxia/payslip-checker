// Social insurance premium calculations (社会保険料)
// Based on 2024 rates (Tokyo)

/**
 * Standard remuneration monthly amount table (標準報酬月額)
 * Returns the standard monthly remuneration class for given gross pay.
 * Simplified: using the actual amount as a proxy.
 */
export function getStandardRemuneration(grossPay: number): number {
  // Standard remuneration brackets (simplified — full table has 50 grades)
  const brackets = [
    58000, 68000, 78000, 88000, 98000, 104000, 110000, 118000, 126000,
    134000, 142000, 150000, 160000, 170000, 180000, 190000, 200000,
    220000, 240000, 260000, 280000, 300000, 320000, 340000, 360000,
    380000, 410000, 440000, 470000, 500000, 530000, 560000, 590000,
    620000, 650000, 680000, 710000, 750000, 790000, 830000, 880000,
    930000, 980000, 1030000, 1090000, 1150000, 1210000, 1270000, 1330000,
    1390000,
  ];

  for (const bracket of brackets) {
    if (grossPay <= bracket) return bracket;
  }
  return 1390000; // max
}

/**
 * Health insurance premium (健康保険料) — employee's share.
 * Tokyo rate 2024: 9.98% total → employee 4.99%
 */
export function calcHealthInsurance(grossPay: number): number {
  const standard = getStandardRemuneration(grossPay);
  return Math.floor(standard * 0.0499);
}

/**
 * Welfare pension premium (厚生年金保険料) — employee's share.
 * Rate: 18.3% total → employee 9.15%
 * Cap: standard remuneration ¥650,000
 */
export function calcWelfarePension(grossPay: number, age: number): number {
  // Pension applies up to age 69
  if (age >= 70) return 0;
  const standard = Math.min(getStandardRemuneration(grossPay), 650000);
  return Math.floor(standard * 0.0915);
}

/**
 * Long-term care insurance (介護保険料) — applies to age 40–64.
 * Tokyo rate 2024: 1.60% total → employee 0.80%
 */
export function calcLongTermCare(grossPay: number, age: number): number {
  if (age < 40 || age >= 65) return 0;
  const standard = getStandardRemuneration(grossPay);
  return Math.floor(standard * 0.008);
}

/**
 * Employment insurance premium (雇用保険料) — employee's share.
 * Rate FY2024: 0.6% of total wages (general industry)
 */
export function calcEmploymentInsurance(grossPay: number): number {
  return Math.floor(grossPay * 0.006);
}
