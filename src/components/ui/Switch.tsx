import React from "react";

interface SwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
}

const Switch: React.FC<SwitchProps> = ({ checked, onChange, label }) => (
  <label className="flex items-center cursor-pointer select-none">
    <div className="relative">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
      <div
        className={`w-10 h-6 rounded-full transition-colors duration-200 
          ${checked ? "bg-primary" : "bg-transparent border border-primary"} 
          dark:${checked ? "bg-primary" : "bg-transparent border border-primary"}`}
      ></div>
      <div
        className={`dot absolute top-1/2 transform -translate-y-1/2 left-1 rounded-full transition-transform duration-200 
          ${checked ? "w-4 h-4 bg-bg-input translate-x-4" : "w-3 h-3 bg-primary border border-primary"} 
          dark:${checked ? "w-4 h-4 bg-bg-input translate-x-4" : "w-3 h-3 bg-primary border border-primary"}`}
      ></div>
    </div>
    {label && (
      <span className="ml-3 text-primary dark:text-primary">{label}</span>
    )}
  </label>
);

export default Switch;
