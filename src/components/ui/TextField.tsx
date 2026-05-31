import React, { forwardRef } from "react";

interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  wrapperClassName?: string;
}

const TextField = forwardRef<HTMLInputElement, TextFieldProps>(
  (
    {
      label,
      error,
      hint,
      leftIcon,
      rightIcon,
      className = "",
      wrapperClassName = "",
      id,
      ...props
    },
    ref
  ) => {
    const inputId =
      id || (label ? `tf-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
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
          {leftIcon && (
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-primary/70 dark:text-primary-light/70">
              {leftIcon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={`h-[46px] w-full rounded-xl border bg-bg-input px-4 py-2.5 text-text transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/35 dark:bg-bg-input-dark dark:text-text-light dark:placeholder:text-text-muted-dark/70 ${
              leftIcon ? "pl-10" : ""
            } ${rightIcon ? "pr-10" : ""} ${
              error
                ? "border-error focus:border-error focus:ring-error/30"
                : "border-border-input hover:border-primary/60 focus:border-primary dark:border-border-input-dark dark:hover:border-primary-light/70"
            } ${className}`}
            aria-invalid={!!error || undefined}
            aria-describedby={
              error || hint ? `${inputId}-desc` : undefined
            }
            {...props}
          />
          {rightIcon && (
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-primary/70 dark:text-primary-light/70">
              {rightIcon}
            </span>
          )}
        </div>
        {(error || hint) && (
          <div
            id={`${inputId}-desc`}
            className={`mt-1 text-xs ${error ? "text-error" : "text-text-muted dark:text-text-muted-dark"}`}
          >
            {error || hint}
          </div>
        )}
      </div>
    );
  }
);

TextField.displayName = "TextField";

export default TextField;
