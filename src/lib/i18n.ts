import type { Language } from "@/types/payslip";
import en from "../../messages/en.json";
import vi from "../../messages/vi.json";
import zh from "../../messages/zh.json";

const messages = { en, vi, zh } as const;

type Messages = typeof en;

export function getMessages(lang: Language): Messages {
  return messages[lang as keyof typeof messages] ?? messages.en;
}

export const LANGUAGES: { code: Language; label: string; flag: string }[] = [
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "vi", label: "Tiếng Việt", flag: "🇻🇳" },
  { code: "zh", label: "中文", flag: "🇨🇳" },
];
