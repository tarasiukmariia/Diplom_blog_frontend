import React, { forwardRef } from "react";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  className?: string;
  textareaClassName?: string;
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      label,
      error,
      hint,
      className = "",
      textareaClassName = "",
      id,
      ...props
    },
    ref
  ) => {
    const inputId =
      id || (label ? `ta-${label.replace(/\s+/g, "-").toLowerCase()}` : undefined);
    return (
      <div className={className}>
        {label && (
          <label
            htmlFor={inputId}
            className="mb-1 block text-sm font-medium text-primary dark:text-primary-light"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          className={`w-full rounded-xl border bg-bg-input px-4 py-3 text-text transition-[border-color,box-shadow,background-color] duration-200 placeholder:text-text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/35 dark:bg-bg-input-dark dark:text-text-light dark:placeholder:text-text-muted-dark/70 ${
            error
              ? "border-error focus:border-error focus:ring-error/30"
              : "border-border-input hover:border-primary/60 focus:border-primary dark:border-border-input-dark dark:hover:border-primary-light/70"
          } ${textareaClassName}`}
          aria-invalid={!!error || undefined}
          {...props}
        />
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

Textarea.displayName = "Textarea";

export default Textarea;
