import React from "react";

type ChipColor = "accent" | "success" | "error" | "muted";

interface ChipProps {
  label: string;
  color?: ChipColor;
  onDelete?: () => void;
}

const colorMap: Record<ChipColor, string> = {
  accent:
    "border-primary/35 bg-primary-light/30 text-primary dark:border-primary/45 dark:bg-primary/20 dark:text-primary-light",
  success:
    "border-success/35 bg-success/15 text-success dark:bg-success/20",
  error:
    "border-error/35 bg-error/10 text-error dark:bg-error/20",
  muted:
    "border-border/35 bg-secondary text-text-muted dark:border-border-dark/50 dark:bg-secondary-dark dark:text-text-muted-dark",
};

const Chip: React.FC<ChipProps> = ({ label, color = "accent", onDelete }) => (
  <span
    className={`mb-2 mr-2 inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium transition-colors ${colorMap[color]}`}
  >
    {label}
    {onDelete && (
      <button
        onClick={onDelete}
        className="ml-2 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full text-base leading-none transition-colors hover:bg-black/10 hover:text-error dark:hover:bg-white/10"
        aria-label="Видалити"
        type="button"
      >
        ×
      </button>
    )}
  </span>
);

export default Chip;
