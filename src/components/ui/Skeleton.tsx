import React from "react";

interface SkeletonProps {
  className?: string;
  rounded?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className = "",
  rounded = "rounded-xl",
}) => (
  <div
    aria-hidden
    className={`shimmer-skeleton ${rounded} ${className}`}
  />
);

export const PostCardSkeleton: React.FC = () => (
  <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-border/20 bg-surface p-6 pb-5 shadow-sm ring-1 ring-black/5 dark:border-border-dark/25 dark:bg-surface-dark dark:ring-white/5">
    <Skeleton className="-mx-6 -mt-6 mb-5 h-48 rounded-none" rounded="" />
    <Skeleton className="mb-3 h-6 w-3/4" />
    <Skeleton className="mb-2 h-4 w-1/3" />
    <Skeleton className="mb-2 h-3 w-full" />
    <Skeleton className="mb-6 h-3 w-5/6" />
    <div className="mt-auto flex gap-2">
      <Skeleton className="h-9 w-24 rounded-xl" rounded="" />
      <Skeleton className="h-9 w-24 rounded-xl" rounded="" />
    </div>
  </div>
);

export default Skeleton;
