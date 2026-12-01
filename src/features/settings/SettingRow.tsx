import React from "react";
import type { LucideIcon } from "lucide-react";

interface SettingRowProps {
  Icon: LucideIcon;
  tone: keyof typeof TONES;
  label: string;
  hint: string;
  children: React.ReactNode;
}

const TONES = {
  primary: "bg-primary-container text-on-primary-fixed",
  secondary: "bg-secondary-container text-on-secondary-fixed",
  tertiary: "bg-tertiary-container text-on-surface",
};

/** One line of the settings list: icon, name, explanation and a control. */
export function SettingRow({ Icon, tone, label, hint, children }: SettingRowProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
      <div className="flex items-center gap-3.5 min-w-0 flex-1 basis-48">
        <div
          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${TONES[tone]}`}
        >
          <Icon className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <span className="text-sm font-semibold text-on-surface block">{label}</span>
          <span className="text-xs text-on-surface-variant block">{hint}</span>
        </div>
      </div>
      {children}
    </div>
  );
}

interface SwitchProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function Switch({ label, checked, onChange }: SwitchProps) {
  return (
    <label className="relative inline-flex items-center cursor-pointer shrink-0 min-h-[40px]">
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only peer"
        aria-label={label}
      />
      <div className="relative w-9 h-5 bg-hairline rounded-full peer-focus-visible:ring-2 peer-focus-visible:ring-primary peer-checked:after:translate-x-4 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-surface-container-lowest after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary" />
    </label>
  );
}
