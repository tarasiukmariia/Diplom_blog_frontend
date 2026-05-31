import { useMemo } from "react";

const WORDS_PER_MINUTE = 190;

export function useReadingTime(content: string | undefined | null): number {
  return useMemo(() => {
    if (!content) return 0;
    const clean = content
      .replace(/```[\s\S]*?```/g, " ")
      .replace(/`[^`]*`/g, " ")
      .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
      .replace(/\[[^\]]*\]\([^)]*\)/g, " ")
      .replace(/[#>*_~-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    if (!clean) return 0;
    const words = clean.split(" ").length;
    return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
  }, [content]);
}
