import { useScrollProgress } from "../hooks/useParallax";

interface ScrollProgressBarProps {
  className?: string;
}

const ScrollProgressBar = ({ className = "" }: ScrollProgressBarProps) => {
  const progress = useScrollProgress();
  return (
    <div
      aria-hidden
      className={`pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] ${className}`}
    >
      <div
        className="h-full origin-left bg-gradient-to-r from-primary via-primary-hover to-primary-light shadow-[0_0_16px_rgba(164,143,122,0.6)] transition-[transform] duration-150 ease-out will-change-transform dark:from-primary-light dark:via-primary dark:to-primary-light"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
};

export default ScrollProgressBar;
