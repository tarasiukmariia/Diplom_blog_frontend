import React from "react";

export type ButtonVariant = "primary" | "outline" | "ghost" | "soft";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
}

const base =
  "cursor-pointer relative inline-flex items-center justify-center gap-2 select-none rounded-xl text-sm font-semibold tracking-wide transition-[background-color,color,border-color,box-shadow,transform,opacity] duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface dark:focus-visible:ring-offset-surface-dark disabled:cursor-not-allowed disabled:opacity-60";

const sizes: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2.5",
  lg: "px-6 py-3 text-base",
};

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-text-light shadow-sm hover:bg-primary-hover hover:shadow-md active:scale-[0.98] dark:bg-primary dark:hover:bg-primary-hover",
  outline:
    "border border-primary/70 bg-transparent text-primary hover:border-primary hover:bg-primary hover:text-text-light hover:shadow-sm active:scale-[0.98] dark:border-primary dark:text-primary-light dark:hover:bg-primary dark:hover:text-text-light",
  ghost:
    "bg-transparent text-primary hover:text-primary-hover dark:text-primary-light dark:hover:text-primary-light",
  soft:
    "bg-primary-light/30 text-primary hover:bg-primary-light/50 active:scale-[0.98] dark:bg-primary/15 dark:text-primary-light dark:hover:bg-primary/25",
};

const Spinner = () => (
  <svg
    className="h-4 w-4 animate-spin"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden
  >
    <circle
      cx="12"
      cy="12"
      r="9"
      stroke="currentColor"
      strokeOpacity="0.22"
      strokeWidth="3"
    />
    <path
      d="M21 12a9 9 0 0 0-9-9"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
);

const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  size = "md",
  children,
  className = "",
  disabled,
  isLoading = false,
  leftIcon,
  rightIcon,
  type = "button",
  ...props
}) => (
  <button
    type={type}
    className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
    disabled={disabled || isLoading}
    aria-busy={isLoading || undefined}
    {...props}
  >
    {isLoading ? <Spinner /> : leftIcon}
    {children}
    {!isLoading && rightIcon}
  </button>
);

export default Button;
