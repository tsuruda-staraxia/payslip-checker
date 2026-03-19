"use client";

import { useState } from "react";
import { PayslipForm } from "@/components/payslip/PayslipForm";
import { ResultCard } from "@/components/payslip/ResultCard";
import { LanguageSwitcher } from "@/components/payslip/LanguageSwitcher";
import { calculatePayslip } from "@/lib/calculations";
import type { Language, PayslipInput, PayslipResult } from "@/types/payslip";
import { getMessages } from "@/lib/i18n";

export default function Home() {
  const [lang, setLang] = useState<Language>("en");
  const [result, setResult] = useState<PayslipResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const t = getMessages(lang);

  function handleSubmit(input: PayslipInput) {
    setIsLoading(true);
    // Simulate slight delay for UX feedback
    setTimeout(() => {
      const res = calculatePayslip(input);
      setResult(res);
      setIsLoading(false);
    }, 300);
  }

  function handleReset() {
    setResult(null);
  }

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-2">
          <LanguageSwitcher current={lang} onChange={setLang} />
          <h1 className="text-3xl font-bold text-gray-900">{t.meta.title}</h1>
          <p className="text-gray-500 text-sm">{t.meta.description}</p>
        </div>

        {/* Main card */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          {result ? (
            <div className="space-y-6">
              <ResultCard result={result} lang={lang} />
              <button
                onClick={handleReset}
                className="w-full border border-gray-300 text-gray-600 hover:bg-gray-50 font-medium py-2 px-4 rounded-xl transition-colors"
              >
                {t.common.reset}
              </button>
            </div>
          ) : (
            <PayslipForm lang={lang} onSubmit={handleSubmit} isLoading={isLoading} />
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-gray-400">
          © 2025 Japan Payslip Checker · Staraxia
        </p>
      </div>
    </main>
  );
}
