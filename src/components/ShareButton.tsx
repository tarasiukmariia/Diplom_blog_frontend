import React, { useState } from "react";
import Button, { type ButtonSize } from "./ui/Button";
import toast from "react-hot-toast";

type ShareButtonProps = {
  href?: string;
  size?: ButtonSize;
  className?: string;
};

const LinkIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.72" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

const CheckIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export const ShareButton = ({
  href,
  size = "md",
  className = "",
}: ShareButtonProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const url = href || window.location.href;

    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).then(
        () => {
          showCopied();
        },
        () => {
          legacyCopy(url);
        }
      );
    } else {
      legacyCopy(url);
    }
  };

  const legacyCopy = (url: string) => {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = url;
      textarea.style.cssText =
        "position:fixed;top:-9999px;left:-9999px;opacity:0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      if (ok) {
        showCopied();
      } else {
        toast.error("Не вдалося скопіювати посилання");
      }
    } catch {
      toast.error("Не вдалося скопіювати посилання");
    }
  };

  const showCopied = () => {
    setCopied(true);
    toast.success("Посилання скопійовано в буфер обміну!");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button
      type="button"
      variant="outline"
      size={size}
      onClick={handleCopy}
      className={`transition-colors duration-200 ${
        copied
          ? "border-success/70 bg-success/10 text-success hover:bg-success/15 dark:border-success/60 dark:text-success"
          : ""
      } ${className}`}
      leftIcon={copied ? <CheckIcon /> : <LinkIcon />}
    >
      {copied ? "Скопійовано" : "Поширити"}
    </Button>
  );
};
