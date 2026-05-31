import { useEffect, useRef, useState } from "react";

export interface UseScrollParallaxOptions {
  speed?: number;
  max?: number;
  disabled?: boolean;
}

export function useScrollParallax<T extends HTMLElement = HTMLDivElement>({
  speed = 0.25,
  max = 140,
  disabled = false,
}: UseScrollParallaxOptions = {}) {
  const ref = useRef<T | null>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (disabled) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const node = ref.current;
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const viewportH = window.innerHeight || 1;
        const progress = (viewportH / 2 - (rect.top + rect.height / 2)) / viewportH;
        const raw = progress * speed * 200;
        const clamped = Math.max(-max, Math.min(max, raw));
        setOffset(clamped);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [speed, max, disabled]);

  return { ref, offset } as const;
}

export function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const compute = () => {
      frame = 0;
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const height =
        (document.documentElement.scrollHeight || 0) -
        (document.documentElement.clientHeight || 0);
      setProgress(height > 0 ? Math.min(1, Math.max(0, scrollTop / height)) : 0);
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return progress;
}

export interface UseMouseParallaxOptions {
  strength?: number;
  disabled?: boolean;
}

export function useMouseParallax<T extends HTMLElement = HTMLDivElement>({
  strength = 14,
  disabled = false,
}: UseMouseParallaxOptions = {}) {
  const ref = useRef<T | null>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (disabled) return;
    const node = ref.current;
    if (!node) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const handleMove = (e: MouseEvent) => {
      const rect = node.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      setCoords({ x: dx * strength, y: dy * strength });
    };
    const handleLeave = () => setCoords({ x: 0, y: 0 });

    node.addEventListener("mousemove", handleMove);
    node.addEventListener("mouseleave", handleLeave);
    return () => {
      node.removeEventListener("mousemove", handleMove);
      node.removeEventListener("mouseleave", handleLeave);
    };
  }, [strength, disabled]);

  return { ref, coords } as const;
}
