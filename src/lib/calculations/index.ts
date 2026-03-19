// Main payslip calculation entry point

import type { PayslipInput, PayslipResult, DeductionBreakdown, PayslipAlert } from "@/types/payslip";
import { calcOvertimePay } from "./overtime";
import {
  calcHealthInsurance,
  calcWelfarePension,
  calcLongTermCare,
  calcEmploymentInsurance,
} from "./socialInsurance";
import { calcIncomeTax } from "./incomeTax";

export function calculatePayslip(input: PayslipInput): PayslipResult {
  const overtime = calcOvertimePay(input);
  const grossPay = input.baseSalary + overtime.total;

  const healthInsurance = calcHealthInsurance(grossPay);
  const welfarePension = calcWelfarePension(grossPay, input.age);
  const longTermCare = calcLongTermCare(grossPay, input.age);
  const employmentInsurance = calcEmploymentInsurance(grossPay);

  const socialInsuranceTotal = healthInsurance + welfarePension + longTermCare + employmentInsurance;
  const incomeTax = calcIncomeTax(grossPay, socialInsuranceTotal);

  // Inhabitant tax: not withheld in first year; user can input manually
  const inhabitantTax = 0;

  const deductions: DeductionBreakdown = {
    healthInsurance,
    welfarePension,
    longTermCare,
    employmentInsurance,
    incomeTax,
    inhabitantTax,
    total: socialInsuranceTotal + incomeTax + inhabitantTax,
  };

  const netPay = grossPay - deductions.total;

  // Generate alerts
  const alerts: PayslipAlert[] = generateAlerts(input, overtime);

  return {
    grossPay,
    overtime,
    deductions,
    netPay,
    alerts,
  };
}

function generateAlerts(
  input: PayslipInput,
  overtime: ReturnType<typeof calcOvertimePay>
): PayslipAlert[] {
  const alerts: PayslipAlert[] = [];

  // Check if overtime hours exist but overtime pay is 0
  if (input.overtimeHours > 0 && overtime.total === 0) {
    alerts.push({
      severity: "error",
      messageKey: "alerts.overtime_not_paid",
    });
  }

  // Flag very high overtime (45h+ monthly is a legal concern)
  if (input.overtimeHours > 45) {
    alerts.push({
      severity: "warning",
      messageKey: "alerts.overtime_limit_exceeded",
      details: { hours: input.overtimeHours },
    });
  }

  return alerts;
}

export { calcOvertimePay } from "./overtime";
export { calcHealthInsurance, calcWelfarePension, calcEmploymentInsurance, calcLongTermCare } from "./socialInsurance";
export { calcIncomeTax } from "./incomeTax";
