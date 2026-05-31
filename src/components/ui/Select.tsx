import React, { forwardRef } from "react";

export interface SelectOption {
  label: string;
  value: string;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  error?: string;
  hint?: string;
  wrapperClassName?: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      options,
      error,
      hint,
      className = "",
      wrapperClassName = "",
      id,
      ...props
    },
    ref
  ) => {
    const inputId =
      id || (label ? `sel-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
    return (
      <div className={wrapperClassName}>
        {label && (
          <label
            htmlFor={inputId}
            className="mb-1 block text-sm font-medium text-primary dark:text-primary-light"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={inputId}
            className={`h-[46px] w-full cursor-pointer appearance-none rounded-xl border bg-bg-input px-4 py-2 pr-10 text-text transition-[border-color,box-shadow,background-color] duration-200 focus:outline-none focus:ring-2 focus:ring-primary/35 dark:bg-bg-input-dark dark:text-text-light ${
              error
                ? "border-error focus:border-error focus:ring-error/30"
                : "border-border-input hover:border-primary/60 focus:border-primary dark:border-border-input-dark dark:hover:border-primary-light/70"
            } ${className}`}
            aria-invalid={!!error || undefined}
            {...props}
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-primary dark:text-primary-light">
            <svg
              width="18"
              height="18"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden
            >
              <path
                d="M6 8L10 12L14 8"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
        {(error || hint) && (
          <div
            className={`mt-1 text-xs ${
              error ? "text-error" : "text-text-muted dark:text-text-muted-dark"
            }`}
          >
            {error || hint}
          </div>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";

export default Select;
