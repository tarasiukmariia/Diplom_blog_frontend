import React from "react";

type BadgeColor = "accent" | "success" | "error" | "muted";

interface BadgeProps {
  children: React.ReactNode;
  color?: BadgeColor;
  className?: string;
}

const colorMap: Record<BadgeColor, string> = {
  accent:
    "border-primary/30 bg-primary-light/30 text-primary dark:border-primary/40 dark:bg-primary/20 dark:text-primary-light",
  success:
    "border-success/35 bg-success/15 text-success dark:border-success/40 dark:bg-success/20",
  error:
    "border-error/35 bg-error/10 text-error dark:border-error/40 dark:bg-error/20",
  muted:
    "border-border/35 bg-secondary text-text-muted dark:border-border-dark/50 dark:bg-secondary-dark dark:text-text-muted-dark",
};

const Badge: React.FC<BadgeProps> = ({
  children,
  color = "accent",
  className = "",
}) => (
  <span
    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide ${colorMap[color]} ${className}`}
  >
    {children}
  </span>
);

export default Badge;
