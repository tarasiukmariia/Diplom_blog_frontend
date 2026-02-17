import { Link } from "react-router-dom";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className = "" }) => {
  return (
    <nav className={`flex items-center text-sm text-text-muted dark:text-text-muted-dark gap-1 ${className}`} aria-label="Хлібні крихти">
      {items.map((item, idx) => (
        <span key={idx} className="flex items-center gap-1">
          {item.href ? (
            <Link to={item.href} className="hover:underline text-primary font-medium">
              {item.label}
            </Link>
          ) : (
            <span className="text-text-muted dark:text-text-muted-dark font-normal">{item.label}</span>
          )}
          {idx < items.length - 1 && <span className="mx-1 text-border">/</span>}
        </span>
      ))}
    </nav>
  );
};

export default Breadcrumbs;
