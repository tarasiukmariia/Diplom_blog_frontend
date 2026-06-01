import React, { useState } from "react";
import TextField from "../../../components/ui/TextField";
import Button from "../../../components/ui/Button";
import Select from "../../../components/ui/Select";
import type { User } from "../../../api/blogAPI.schemas";

interface FilterSortProps {
  search: string;
  authorName: string;
  authorOptions: User[];
  sort: string;
  user?: User;
  onSearchChange: (v: string) => void;
  onAuthorNameChange: (v: string) => void;
  onAuthorSelect: (id: string, name: string) => void;
  onSortChange: (v: string) => void;
  onReset: () => void;
}

const sortOptions = [
  { label: "Нові спочатку", value: "date-desc" },
  { label: "Старі спочатку", value: "date-asc" },
  { label: "Назва (А-Я)", value: "title-asc" },
  { label: "Назва (Я-А)", value: "title-desc" },
];

const SlidersIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <line x1="4" x2="4" y1="21" y2="14" />
    <line x1="4" x2="4" y1="10" y2="3" />
    <line x1="12" x2="12" y1="21" y2="12" />
    <line x1="12" x2="12" y1="8" y2="3" />
    <line x1="20" x2="20" y1="21" y2="16" />
    <line x1="20" x2="20" y1="12" y2="3" />
    <line x1="2" x2="6" y1="14" y2="14" />
    <line x1="10" x2="14" y1="8" y2="8" />
    <line x1="18" x2="22" y1="16" y2="16" />
  </svg>
);

const SearchIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.35-4.35" />
  </svg>
);

const ResetIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
  </svg>
);

const UserIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const FilterSort: React.FC<FilterSortProps> = ({
  search,
  authorName,
  authorOptions,
  sort,
  user,
  onSearchChange,
  onAuthorNameChange,
  onAuthorSelect,
  onSortChange,
  onReset,
}) => {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const hasActiveFilters = search || authorName || sort !== "date-desc";
  const authorListId = "blog-author-options";

  const handleAuthorChange = (value: string) => {
    onAuthorNameChange(value);

    const selectedAuthor = authorOptions.find(
      (author) => author.username?.toLowerCase() === value.trim().toLowerCase(),
    );
    if (selectedAuthor?.id && selectedAuthor.username) {
      onAuthorSelect(selectedAuthor.id, selectedAuthor.username);
    }
  };

  return (
    <div className="mb-10 overflow-hidden rounded-2xl border border-border/35 bg-surface/90 shadow-sm backdrop-blur-sm dark:border-border-dark/40 dark:bg-surface-dark/70">
      <form className="p-4 sm:p-5" onSubmit={(e) => e.preventDefault()}>
        <div className="flex items-end gap-2">
          <div className="flex-1 min-w-0">
            <TextField
              label="Пошук по назві"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Назва або текст поста..."
              leftIcon={<SearchIcon />}
            />
          </div>
          <button
            type="button"
            className={`cursor-pointer flex h-[46px] w-[46px] shrink-0 items-center justify-center rounded-xl border-2 transition-colors duration-200 ${filtersOpen
              ? "border-primary bg-primary text-white"
              : "border-primary/60 text-primary hover:border-primary hover:bg-primary-light/25 dark:border-primary dark:text-primary-light dark:hover:bg-primary/15"
              }`}
            onClick={() => setFiltersOpen((v) => !v)}
            aria-expanded={filtersOpen}
            aria-controls="blog-extra-filters"
            aria-label="Додаткові фільтри"
          >
            <SlidersIcon />
          </button>
        </div>

        <div
          id="blog-extra-filters"
          className={`overflow-hidden transition-all duration-300 ease-out ${filtersOpen ? "mt-4 max-h-[400px] opacity-100" : "max-h-0 opacity-0"
            }`}
        >
          <div className="flex flex-wrap items-end gap-3">
            <div className="w-full sm:w-auto sm:flex-1 md:max-w-[200px]">
              <TextField
                label="Автор"
                value={authorName}
                onChange={(e) => handleAuthorChange(e.target.value)}
                placeholder="Ім'я автора..."
                list={authorListId}
              />
              <datalist id={authorListId}>
                {authorOptions.map((author) => (
                  <option key={author.id} value={author.username || ""} />
                ))}
              </datalist>
            </div>
            <div className="w-full sm:w-auto sm:flex-1 md:max-w-[200px]">
              <Select
                label="Сортування"
                value={sort}
                onChange={(e) => onSortChange(e.target.value)}
                options={sortOptions}
              />
            </div>
            <div className="flex flex-col gap-1">
              <span aria-hidden className="invisible block text-sm font-medium leading-5">
                &nbsp;
              </span>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="soft"
                  onClick={onReset}
                  leftIcon={<ResetIcon />}
                  className="h-11.5"
                >
                  Скинути
                </Button>
                {user?.role === "writer" && (
                  <Button
                    type="button"
                    variant="soft"
                    onClick={() => onAuthorSelect(user.id || "", user.username || "")}
                    leftIcon={<UserIcon />}
                    className="h-11.5"
                  >
                    Мої пости
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </form>

      {hasActiveFilters && (
        <div className="border-t border-border/25 bg-primary-light/10 px-5 py-2 dark:border-border-dark/30 dark:bg-primary/8">
          <p className="text-xs text-text-muted dark:text-text-muted-dark">
            Активні фільтри:{" "}
            {[
              search && `назва «${search}»`,
              authorName && `автор «${authorName}»`,
              sort !== "date-desc" && sortOptions.find((o) => o.value === sort)?.label,
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
      )}
    </div>
  );
};

export default FilterSort;
