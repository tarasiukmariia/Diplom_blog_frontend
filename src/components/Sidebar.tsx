import React, { useEffect } from "react";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  children?: React.ReactNode;
}

const CloseIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
);

const Sidebar: React.FC<SidebarProps> = ({ open, onClose, children }) => {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-[200] transition-all duration-300 ${
        open
          ? "pointer-events-auto visible opacity-100"
          : "pointer-events-none invisible opacity-0"
      }`}
      aria-hidden={!open}
    >
      <div
        className={`absolute inset-0 z-0 cursor-pointer bg-black/45 backdrop-blur-[3px] transition-opacity duration-300 ease-out ${
          open ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
        aria-label="Закрити меню"
      />
      <aside
        className={`absolute right-0 top-0 z-10 flex h-full w-[min(100vw,20rem)] max-w-full flex-col border-l border-border/30 bg-surface/95 shadow-2xl backdrop-blur-xl transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] dark:border-border-dark/40 dark:bg-surface-dark/95 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
      >
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-12 top-12 h-60 w-60 rounded-full bg-primary-light/35 blur-3xl dark:bg-primary/20" />
          <div className="absolute -left-10 bottom-16 h-52 w-52 rounded-full bg-primary/20 blur-3xl dark:bg-primary-light/10" />
        </div>
        <button
          type="button"
          className="absolute right-4 top-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border/30 bg-surface/90 text-primary shadow-sm transition-all hover:rotate-90 hover:border-primary/50 hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 dark:border-border-dark/40 dark:bg-surface-dark/80 dark:text-primary-light"
          aria-label="Закрити меню"
          onClick={onClose}
        >
          <CloseIcon />
        </button>
        <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-6 pt-20">
          {React.Children.map(children, (child, index) => (
            <div
              style={{
                transform: open ? "translateY(0)" : "translateY(10px)",
                opacity: open ? 1 : 0,
                transition:
                  "transform 420ms cubic-bezier(0.22,1,0.36,1), opacity 420ms cubic-bezier(0.22,1,0.36,1)",
                transitionDelay: open ? `${120 + index * 60}ms` : "0ms",
              }}
            >
              {child}
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
};

export default Sidebar;
