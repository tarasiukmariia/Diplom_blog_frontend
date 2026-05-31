export function navTabClassName(): string {
  return [
    "cursor-pointer group relative inline-flex items-center justify-start rounded-xl px-3 py-2 text-sm font-semibold tracking-wide transition-colors duration-300 lg:justify-center",
    "text-primary dark:text-primary-light",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-surface dark:focus-visible:ring-offset-surface-dark",
  ].join(" ");
}

export const navTabUnderlineClass =
  "pointer-events-none absolute inset-x-3 bottom-1 z-0 h-0.5 origin-left rounded-full bg-gradient-to-r from-primary/60 via-primary to-primary/60 transition-[transform,opacity] duration-500 ease-out dark:from-primary-light/50 dark:via-primary-light dark:to-primary-light/50";

export function navTabUnderlineWidth(active: boolean): string {
  return active
    ? "scale-x-100 opacity-100"
    : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100";
}
