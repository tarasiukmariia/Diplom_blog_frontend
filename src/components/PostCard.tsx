import React from "react";
import { Link } from "react-router-dom";
import Button from "./ui/Button";
import { ShareButton } from "./ShareButton";
import { defaultPostCardImage } from "../constants/unsplashPlaceholders";

interface PostCardProps {
  title: string;
  excerpt: string;
  author?: string;
  href?: string;
  className?: string;
  imageUrl?: string;
  date?: string;
  isPreview?: boolean;
}

const PostCard: React.FC<PostCardProps> = ({
  title,
  excerpt,
  author,
  href,
  className = "",
  imageUrl,
  date,
  isPreview = false,
}) => {
  const Wrapper: React.ElementType = href ? Link : "div";
  const wrapperProps = href ? { to: href } : {};

  const resolvedImage = imageUrl || defaultPostCardImage;
  const shareHref =
    typeof window !== "undefined" && href
      ? `${window.location.origin}${href}`
      : href;

  return (
    <Wrapper
      {...wrapperProps}
      className={`group/card relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/20 bg-surface p-6 pb-5 shadow-sm ring-1 ring-black/5 transition-[box-shadow,border-color,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg dark:border-border-dark/25 dark:bg-surface-dark dark:ring-white/5 dark:hover:border-primary/45 dark:hover:shadow-[0_14px_36px_-14px_rgba(0,0,0,0.5)] ${className}`}
    >
      <div className="-mx-6 -mt-6 mb-5 overflow-hidden">
        <div className="relative">
          <img
            src={resolvedImage}
            alt={title}
            loading="lazy"
            decoding="async"
            className="block h-48 w-full object-cover transition-transform duration-700 ease-out group-hover/card:scale-[1.04]"
          />
          {date && (
            <span className="absolute right-3 top-3 inline-flex items-center rounded-full border border-white/20 bg-black/50 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
              {date}
            </span>
          )}
        </div>
      </div>
      <h3 className="mb-2 font-display text-xl font-semibold tracking-tight text-primary sm:text-2xl dark:text-primary-light">
        {title}
      </h3>
      {author && (
        <div className="mb-2 flex items-center gap-2 text-sm text-text-muted dark:text-text-muted-dark">
          <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary-light/30 text-[11px] font-semibold uppercase text-primary dark:bg-primary/25 dark:text-primary-light">
            {author.slice(0, 1)}
          </span>
          <span className="truncate">{author}</span>
        </div>
      )}
      <p className="mb-5 line-clamp-3 flex-1 leading-relaxed text-text-muted dark:text-text-muted-dark">
        {excerpt}
      </p>
      {!isPreview && (
        <div
          className="mt-auto flex flex-wrap items-center gap-3"
          onClick={(e) => e.preventDefault()}
        >
          <Button
            size="sm"
            rightIcon={
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            }
          >
            Читати
          </Button>
          <ShareButton href={shareHref} size="sm" />
        </div>
      )}
    </Wrapper>
  );
};

export default PostCard;
