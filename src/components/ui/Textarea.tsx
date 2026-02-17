import React from "react";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  className?: string;
  textareaClassName?: string;
}

const Textarea: React.FC<TextareaProps> = ({ label, error, className = '', textareaClassName = '', ...props }) => (
  <div className={className}>
    {label && <label className="block mb-1 font-medium text-primary dark:text-primary">{label}</label>}
    <textarea
      className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary bg-bg-input dark:bg-bg-input-dark border-border-input dark:border-border-input-dark text-text dark:text-text-light transition-all duration-200 ${error ? 'border-error' : ''} ${textareaClassName}`}
      {...props}
    />
    {error && <div className="text-error text-xs mt-1">{error}</div>}
  </div>
);

export default Textarea;
