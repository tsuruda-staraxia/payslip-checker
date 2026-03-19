"use client";

import type { PayslipResult, Language } from "@/types/payslip";
import { getMessages } from "@/lib/i18n";

interface Props {
  result: PayslipResult;
  lang: Language;
}

export function ResultCard({ result, lang }: Props) {
  const t = getMessages(lang);
  const { grossPay, netPay, overtime, deductions, alerts } = result;

  return (
    <div className="space-y-5">
      {/* Alerts */}
      {alerts.length > 0 && (
        <div className="space-y-2">
          {alerts.map((alert, i) => (
            <div
              key={i}
              className={`rounded-lg px-4 py-3 text-sm font-medium ${
                alert.severity === "error"
                  ? "bg-red-50 text-red-700 border border-red-200"
                  : "bg-yellow-50 text-yellow-700 border border-yellow-200"
              }`}
            >
              {(t.alerts as Record<string, string>)[alert.messageKey] ?? alert.messageKey}
            </div>
          ))}
        </div>
      )}

      {/* Net pay hero */}
      <div className="bg-blue-600 text-white rounded-2xl px-6 py-5 text-center">
        <p className="text-sm opacity-80 mb-1">{t.result.netPay}</p>
        <p className="text-4xl font-bold">{fmt(netPay)}</p>
      </div>

      {/* Gross */}
      <Row label={t.result.grossPay} value={grossPay} bold />

      {/* Overtime breakdown */}
      {overtime.total > 0 && (
        <Section title={t.result.overtime} total={overtime.total} positive>
          {overtime.regular > 0 && (
            <Row label={t.result.overtimeRegular} value={overtime.regular} indent />
          )}
          {overtime.lateNight > 0 && (
            <Row label={t.result.overtimeLateNight} value={overtime.lateNight} indent />
          )}
          {overtime.holiday > 0 && (
            <Row label={t.result.overtimeHoliday} value={overtime.holiday} indent />
          )}
        </Section>
      )}

      {/* Deductions */}
      <Section title={t.result.deductions} total={deductions.total} negative>
        <Row label={t.result.healthInsurance} value={deductions.healthInsurance} indent negative />
        <Row label={t.result.welfarePension} value={deductions.welfarePension} indent negative />
        {deductions.longTermCare > 0 && (
          <Row label={t.result.longTermCare} value={deductions.longTermCare} indent negative />
        )}
        <Row label={t.result.employmentInsurance} value={deductions.employmentInsurance} indent negative />
        <Row label={t.result.incomeTax} value={deductions.incomeTax} indent negative />
        {deductions.inhabitantTax > 0 && (
          <Row label={t.result.inhabitantTax} value={deductions.inhabitantTax} indent negative />
        )}
      </Section>

      <p className="text-xs text-gray-400 text-center pt-2">
        ※ This is an estimate. Actual amounts may vary by employer and municipality.
      </p>
    </div>
  );
}

function fmt(n: number) {
  return "¥" + n.toLocaleString("ja-JP");
}

function Row({
  label,
  value,
  bold,
  indent,
  negative,
  positive,
}: {
  label: string;
  value: number;
  bold?: boolean;
  indent?: boolean;
  negative?: boolean;
  positive?: boolean;
}) {
  return (
    <div className={`flex justify-between items-center py-1 ${indent ? "pl-4" : ""}`}>
      <span className={`text-sm ${bold ? "font-bold text-gray-800" : "text-gray-600"}`}>
        {label}
      </span>
      <span
        className={`text-sm font-medium ${
          negative ? "text-red-600" : positive ? "text-green-600" : "text-gray-800"
        } ${bold ? "font-bold text-base" : ""}`}
      >
        {negative ? "−" : ""}{fmt(value)}
      </span>
    </div>
  );
}

function Section({
  title,
  total,
  children,
  negative,
  positive,
}: {
  title: string;
  total: number;
  children: React.ReactNode;
  negative?: boolean;
  positive?: boolean;
}) {
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <div className="flex justify-between items-center px-4 py-3 bg-gray-50">
        <span className="font-semibold text-gray-700 text-sm">{title}</span>
        <span
          className={`font-bold text-sm ${
            negative ? "text-red-600" : positive ? "text-green-600" : "text-gray-800"
          }`}
        >
          {negative ? "−" : "+"}{fmt(total)}
        </span>
      </div>
      <div className="px-4 py-2 divide-y divide-gray-100">{children}</div>
    </div>
  );
}
