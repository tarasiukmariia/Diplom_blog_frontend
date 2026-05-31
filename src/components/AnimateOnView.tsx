import React, { useRef, useEffect, useState, useMemo } from "react";

export type AnimateVariant =
  | "slide-up"
  | "slide-down"
  | "slide-left"
  | "slide-right"
  | "fade"
  | "scale";

interface AnimateOnViewProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: AnimateVariant;
  distance?: number;
  once?: boolean;
  threshold?: number;
}

const hiddenTransform = (variant: AnimateVariant, distance: number) => {
  switch (variant) {
    case "slide-down":
      return `translateY(-${distance}px)`;
    case "slide-left":
      return `translateX(${distance}px)`;
    case "slide-right":
      return `translateX(-${distance}px)`;
    case "scale":
      return "scale(0.94)";
    case "fade":
      return "none";
    case "slide-up":
    default:
      return `translateY(${distance}px)`;
  }
};

const AnimateOnView: React.FC<AnimateOnViewProps> = ({
  children,
  className = "",
  delay = 0,
  variant = "slide-up",
  distance = 22,
  once = true,
  threshold = 0.15,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVisible(true);
      return;
    }
    const observer = new window.IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          window.setTimeout(() => setVisible(true), delay);
          if (once) observer.disconnect();
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [delay, once, threshold]);

  const style = useMemo(
    () => ({
      transform: visible ? "translate3d(0,0,0) scale(1)" : hiddenTransform(variant, distance),
      opacity: visible ? 1 : 0,
    }),
    [visible, variant, distance]
  );

  return (
    <div
      ref={ref}
      className={`motion-safe:transition-[opacity,transform] motion-safe:duration-[700ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] motion-reduce:transition-none ${className}`}
      style={style}
    >
      {children}
    </div>
  );
};

export default AnimateOnView;
