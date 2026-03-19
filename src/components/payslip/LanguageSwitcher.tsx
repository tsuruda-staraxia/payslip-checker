"use client";

import { LANGUAGES } from "@/lib/i18n";
import type { Language } from "@/types/payslip";

interface Props {
  current: Language;
  onChange: (lang: Language) => void;
}

export function LanguageSwitcher({ current, onChange }: Props) {
  return (
    <div className="flex gap-2 justify-end">
      {LANGUAGES.map((lang) => (
        <button
          key={lang.code}
          onClick={() => onChange(lang.code)}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
            current === lang.code
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200"
          }`}
        >
          {lang.flag} {lang.label}
        </button>
      ))}
    </div>
  );
}
