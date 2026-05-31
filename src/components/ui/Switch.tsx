import React from "react";

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
}

const Switch: React.FC<SwitchProps> = ({
  checked,
  onChange,
  label,
  disabled,
}) => (
  <label
    className={`inline-flex items-center gap-3 ${
      disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
    } select-none`}
  >
    <span className="relative inline-block h-6 w-11 shrink-0">
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        className="peer sr-only"
      />
      <span
        className={`absolute inset-0 rounded-full border transition-colors duration-300 ease-out ${
          checked
            ? "border-primary bg-primary dark:border-primary-light dark:bg-primary"
            : "border-border-input bg-transparent dark:border-border-input-dark"
        }`}
      />
      <span
        className={`absolute top-1/2 -translate-y-1/2 rounded-full bg-white shadow-sm transition-[transform,width,height] duration-300 ease-out ${
          checked
            ? "left-[1.45rem] h-4 w-4 dark:bg-bg-input"
            : "left-1 h-4 w-4 bg-primary/70 dark:bg-primary-light/80"
        }`}
      />
    </span>
    {label && (
      <span className="text-sm text-text-muted dark:text-text-muted-dark">
        {label}
      </span>
    )}
  </label>
);

export default Switch;
