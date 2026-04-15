import React, { forwardRef } from "react";

interface FileInputProps {
  label: string;
  name: string;
  onChange?: (file: File | null) => void;
  error?: string;
  className?: string;
}

const FileInput = forwardRef<HTMLInputElement, FileInputProps>(
  ({ label, name, onChange, error, className, ...props }, ref) => {
    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0] || null;
      if (onChange) {
        onChange(file);
      }
    };

    return (
      <div className={`flex flex-col ${className}`}>
        <label
          htmlFor={name}
          className="text-sm font-medium text-primary dark:text-primary"
        >
          {label}
        </label>
        <input
          ref={ref}
          id={name}
          name={name}
          type="file"
          onChange={handleFileChange}
          className="mt-1 block w-full text-sm text-primary file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border file:border-accent file:text-sm file:font-semibold file:bg-gray-50 file:text-accent hover:file:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary dark:file:bg-transparent dark:file:border-accent dark:file:text-primary dark:hover:file:bg-transparent rounded-lg cursor-pointer"
          {...props}
        />
        {error && <span className="mt-1 text-sm text-red-500">{error}</span>}
      </div>
    );
  }
);

FileInput.displayName = "FileInput";

export default FileInput;
