// Overtime pay calculations based on Labor Standards Act (労働基準法 第37条)

import type { PayslipInput, OvertimeBreakdown } from "@/types/payslip";

/**
 * Calculate the hourly rate from monthly salary and scheduled hours.
 * Ref: 労基法施行規則第19条
 */
export function calcHourlyRate(
  baseSalary: number,
  scheduledWorkingHours: number
): number {
  if (scheduledWorkingHours <= 0) return 0;
  return baseSalary / scheduledWorkingHours;
}

/**
 * Calculate overtime pay breakdown.
 *
 * Multipliers (労基法37条):
 *   Regular overtime:   × 1.25
 *   Late-night (22-05): × 1.50 (1.25 + 0.25 night premium)
 *   Holiday work:       × 1.35
 *
 * Note: Late-night hours are assumed to already be counted within overtimeHours.
 * Holiday hours are separate from overtime hours.
 */
export function calcOvertimePay(input: PayslipInput): OvertimeBreakdown {
  const { baseSalary, scheduledWorkingHours, overtimeHours, lateNightHours, holidayHours } = input;

  const hourlyRate = calcHourlyRate(baseSalary, scheduledWorkingHours);

  // Regular overtime: hours beyond scheduled (excluding late-night premium portion)
  const regularOvertimeHours = Math.max(0, overtimeHours - lateNightHours);
  const regular = Math.floor(regularOvertimeHours * hourlyRate * 1.25);

  // Late-night overtime: 1.50x total (25% regular + 25% late-night premium)
  const lateNight = Math.floor(lateNightHours * hourlyRate * 1.5);

  // Holiday work: 1.35x
  const holiday = Math.floor(holidayHours * hourlyRate * 1.35);

  return {
    regular,
    lateNight,
    holiday,
    total: regular + lateNight + holiday,
  };
}
