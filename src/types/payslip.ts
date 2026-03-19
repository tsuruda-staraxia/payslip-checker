// Types for payslip input and calculation results

export type Language = "en" | "vi" | "zh" | "tl" | "id";

export interface PayslipInput {
  /** Monthly base salary (monthly wage) in JPY */
  baseSalary: number;
  /** Actual working hours in the month */
  actualWorkingHours: number;
  /** Scheduled working hours per month (e.g. 160) */
  scheduledWorkingHours: number;
  /** Overtime hours (beyond scheduled) */
  overtimeHours: number;
  /** Late-night overtime hours (22:00–05:00) */
  lateNightHours: number;
  /** Holiday working hours */
  holidayHours: number;
  /** Employment type */
  employmentType: "full-time" | "part-time";
  /** Age of employee (affects pension eligibility) */
  age: number;
  /** Prefecture code for inhabitant tax rate (optional) */
  prefecture?: string;
}

export interface DeductionBreakdown {
  /** Health insurance premium (健康保険料) */
  healthInsurance: number;
  /** Welfare pension premium (厚生年金保険料) */
  welfarePension: number;
  /** Employment insurance premium (雇用保険料) */
  employmentInsurance: number;
  /** Long-term care insurance (介護保険料, age 40+) */
  longTermCare: number;
  /** Income tax withheld (所得税) */
  incomeTax: number;
  /** Inhabitant tax (住民税) — if provided on payslip */
  inhabitantTax: number;
  /** Total deductions */
  total: number;
}

export interface OvertimeBreakdown {
  /** Regular overtime pay (125%) */
  regular: number;
  /** Late-night overtime pay (150%) */
  lateNight: number;
  /** Holiday overtime pay (135%) */
  holiday: number;
  /** Total overtime pay */
  total: number;
}

export interface PayslipResult {
  /** Gross pay before deductions */
  grossPay: number;
  /** Overtime breakdown */
  overtime: OvertimeBreakdown;
  /** Deduction breakdown */
  deductions: DeductionBreakdown;
  /** Net pay (take-home) */
  netPay: number;
  /** Alerts/warnings (e.g. underpaid overtime) */
  alerts: PayslipAlert[];
}

export type AlertSeverity = "error" | "warning" | "info";

export interface PayslipAlert {
  severity: AlertSeverity;
  /** i18n key for the alert message */
  messageKey: string;
  /** Optional numeric details for interpolation */
  details?: Record<string, number | string>;
}
