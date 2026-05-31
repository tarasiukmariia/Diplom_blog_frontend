import React, { forwardRef, useState } from "react";

interface FileInputProps {
  label: string;
  name: string;
  onChange?: (file: File | null) => void;
  error?: string;
  className?: string;
  accept?: string;
}

const UploadIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" x2="12" y1="3" y2="15" />
  </svg>
);

const FileInput = forwardRef<HTMLInputElement, FileInputProps>(
  (
    { label, name, onChange, error, className = "", accept = "image/*" },
    ref
  ) => {
    const [fileName, setFileName] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0] || null;
      setFileName(file?.name ?? null);
      onChange?.(file);
    };

    return (
      <div className={`flex flex-col ${className}`}>
        <label
          htmlFor={name}
          className="mb-1 text-sm font-medium text-primary dark:text-primary-light"
        >
          {label}
        </label>
        <div
          className={`group relative flex cursor-pointer items-center justify-center rounded-xl border-2 border-dashed px-4 py-6 text-sm font-medium text-primary transition-all duration-300 ease-out hover:border-primary hover:bg-primary-light/20 dark:text-primary-light dark:hover:bg-primary/15 ${
            isDragging
              ? "border-primary bg-primary-light/25 dark:bg-primary/15"
              : "border-border-input/80 dark:border-border-input-dark/80"
          } ${error ? "border-error" : ""}`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            const file = e.dataTransfer.files?.[0] || null;
            if (file) {
              setFileName(file.name);
              onChange?.(file);
            }
          }}
        >
          <div className="flex items-center gap-3 text-center">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-primary/35 bg-primary-light/25 text-primary dark:border-primary/40 dark:bg-primary/15 dark:text-primary-light">
              <UploadIcon />
            </span>
            <span className="flex flex-col items-start">
              <span className="text-sm text-primary dark:text-primary-light">
                {fileName
                  ? fileName
                  : "Перетягніть файл сюди або натисніть для вибору"}
              </span>
              <span className="text-xs text-text-muted dark:text-text-muted-dark">
                PNG, JPG, WebP — до 10MB
              </span>
            </span>
          </div>
          <input
            ref={ref}
            id={name}
            name={name}
            type="file"
            accept={accept}
            onChange={handleFileChange}
            className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
            aria-label={label}
          />
        </div>
        {error && (
          <span className="mt-1 text-xs text-error">{error}</span>
        )}
      </div>
    );
  }
);

FileInput.displayName = "FileInput";

export default FileInput;
