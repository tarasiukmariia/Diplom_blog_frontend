import React from "react";

interface LoaderProps {
  size?: number;
  color?: string;
  className?: string;
}

const Loader: React.FC<LoaderProps> = ({ size = 32, color, className = "" }) => (
  <svg
    className={`mx-auto block animate-spin ${className}`}
    width={size}
    height={size}
    viewBox="0 0 50 50"
    role="status"
    aria-label="Завантаження"
  >
    <circle
      cx="25"
      cy="25"
      r="20"
      fill="none"
      stroke={color || "var(--color-primary)"}
      strokeWidth="5"
      strokeOpacity="0.18"
    />
    <circle
      cx="25"
      cy="25"
      r="20"
      fill="none"
      stroke={color || "var(--color-primary)"}
      strokeWidth="5"
      strokeDasharray="31.4 94.2"
      strokeLinecap="round"
    />
  </svg>
);

export default Loader;
