import React, { useEffect, useState } from "react";

const SunIcon = ({ visible }: { visible: boolean }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`absolute transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
      visible
        ? "rotate-0 scale-100 opacity-100"
        : "-rotate-90 scale-75 opacity-0"
    }`}
    aria-hidden
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

const MoonIcon = ({ visible }: { visible: boolean }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`absolute transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
      visible
        ? "rotate-0 scale-100 opacity-100"
        : "rotate-90 scale-75 opacity-0"
    }`}
    aria-hidden
  >
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);

const ThemeSwitcher: React.FC = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("theme");
      if (saved === "dark") return true;
      if (saved === "light") return false;
      return false;
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.body.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  return (
    <button
      type="button"
      onClick={() => setIsDark((v) => !v)}
      className="relative flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-border/45 bg-surface/90 text-text shadow-sm transition-all duration-300 hover:-rotate-6 hover:border-primary/50 hover:bg-primary-light/25 hover:text-primary hover:shadow-md active:scale-[0.94] dark:border-border-dark/50 dark:bg-surface-dark/90 dark:text-text-light dark:hover:border-primary/40 dark:hover:bg-primary/10 dark:hover:text-primary-light"
      aria-label={isDark ? "Увімкнути світлу тему" : "Увімкнути темну тему"}
      title={isDark ? "Світла тема" : "Темна тема"}
    >
      <SunIcon visible={isDark} />
      <MoonIcon visible={!isDark} />
    </button>
  );
};

export default ThemeSwitcher;
