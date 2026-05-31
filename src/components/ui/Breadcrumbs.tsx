import { Link } from "react-router-dom";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  items,
  className = "",
}) => {
  return (
    <nav
      className={`flex flex-wrap items-center gap-1 text-sm text-text-muted dark:text-text-muted-dark ${className}`}
      aria-label="Хлібні крихти"
    >
      {items.map((item, idx) => (
        <span key={idx} className="flex items-center gap-1">
          {item.href ? (
            <Link
              to={item.href}
              className="animated-link font-medium text-primary transition-colors hover:text-primary-hover dark:text-primary-light dark:hover:text-primary-light/80"
            >
              {item.label}
            </Link>
          ) : (
            <span
              className="max-w-[40ch] truncate font-normal text-text dark:text-text-light"
              title={item.label}
            >
              {item.label}
            </span>
          )}
          {idx < items.length - 1 && (
            <span className="mx-1 text-border/60 dark:text-border-dark/60">/</span>
          )}
        </span>
      ))}
    </nav>
  );
};

export default Breadcrumbs;
