"use client";

import type { PayslipInput, Language } from "@/types/payslip";
import { getMessages } from "@/lib/i18n";

interface Props {
  lang: Language;
  onSubmit: (input: PayslipInput) => void;
  isLoading?: boolean;
}

const defaultValues: PayslipInput = {
  baseSalary: 250000,
  actualWorkingHours: 180,
  scheduledWorkingHours: 160,
  overtimeHours: 20,
  lateNightHours: 0,
  holidayHours: 0,
  employmentType: "full-time",
  age: 30,
};

export function PayslipForm({ lang, onSubmit, isLoading }: Props) {
  const t = getMessages(lang);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const input: PayslipInput = {
      baseSalary: Number(fd.get("baseSalary")),
      actualWorkingHours: Number(fd.get("actualWorkingHours")),
      scheduledWorkingHours: Number(fd.get("scheduledWorkingHours")),
      overtimeHours: Number(fd.get("overtimeHours")),
      lateNightHours: Number(fd.get("lateNightHours")),
      holidayHours: Number(fd.get("holidayHours")),
      employmentType: fd.get("employmentType") as PayslipInput["employmentType"],
      age: Number(fd.get("age")),
    };
    onSubmit(input);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <h2 className="text-xl font-bold text-gray-800">{t.form.title}</h2>

      <Field
        name="baseSalary"
        label={t.form.baseSalary}
        hint={t.form.baseSalaryHint}
        defaultValue={defaultValues.baseSalary}
        min={0}
        step={1000}
      />

      <div className="grid grid-cols-2 gap-4">
        <Field
          name="scheduledWorkingHours"
          label={t.form.scheduledWorkingHours}
          hint={t.form.scheduledWorkingHoursHint}
          defaultValue={defaultValues.scheduledWorkingHours}
          min={1}
          max={300}
        />
        <Field
          name="actualWorkingHours"
          label={t.form.actualWorkingHours}
          defaultValue={defaultValues.actualWorkingHours}
          min={0}
          max={400}
        />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Field
          name="overtimeHours"
          label={t.form.overtimeHours}
          hint={t.form.overtimeHoursHint}
          defaultValue={defaultValues.overtimeHours}
          min={0}
          max={200}
          step={0.5}
        />
        <Field
          name="lateNightHours"
          label={t.form.lateNightHours}
          defaultValue={defaultValues.lateNightHours}
          min={0}
          max={200}
          step={0.5}
        />
        <Field
          name="holidayHours"
          label={t.form.holidayHours}
          defaultValue={defaultValues.holidayHours}
          min={0}
          max={200}
          step={0.5}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Field
          name="age"
          label={t.form.age}
          defaultValue={defaultValues.age}
          min={16}
          max={80}
        />
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">
            {t.form.employmentType}
          </label>
          <select
            name="employmentType"
            defaultValue="full-time"
            className="border border-gray-300 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="full-time">{t.form.fullTime}</option>
            <option value="part-time">{t.form.partTime}</option>
          </select>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold py-3 px-6 rounded-xl transition-colors text-lg"
      >
        {isLoading ? t.common.loading : t.common.calculate}
      </button>
    </form>
  );
}

// --- small reusable field ---
interface FieldProps {
  name: string;
  label: string;
  hint?: string;
  defaultValue: number;
  min?: number;
  max?: number;
  step?: number;
}

function Field({ name, label, hint, defaultValue, min, max, step = 1 }: FieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      {hint && <p className="text-xs text-gray-400">{hint}</p>}
      <input
        type="number"
        name={name}
        defaultValue={defaultValue}
        min={min}
        max={max}
        step={step}
        required
        className="border border-gray-300 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  );
}
