import React from "react";

interface DividerProps {
  className?: string;
}

const Divider: React.FC<DividerProps> = ({ className = "" }) => (
  <div
    aria-hidden
    className={`my-4 h-px w-full bg-gradient-to-r from-transparent via-border/50 to-transparent dark:via-border-dark/50 ${className}`}
  />
);

export default Divider;
