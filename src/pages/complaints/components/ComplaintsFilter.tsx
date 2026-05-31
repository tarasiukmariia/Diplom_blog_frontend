import React from "react";
import Select from "../../../components/ui/Select";
import TextField from "../../../components/ui/TextField";
import { ComplaintStatus } from "../../../api/blogAPI.schemas";

interface ComplaintsFilterProps {
  status: string;
  postSlug: string;
  onStatusChange: (value: string) => void;
  onPostSlugChange: (value: string) => void;
}

const ComplaintsFilter: React.FC<ComplaintsFilterProps> = ({
  status,
  postSlug,
  onStatusChange,
  onPostSlugChange,
}) => {
  return (
    <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-border/35 bg-surface/90 p-5 shadow-sm backdrop-blur-sm dark:border-border-dark/40 dark:bg-surface-dark/70 sm:flex-row sm:items-end sm:p-6">
      <Select
        label="Статус"
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        options={[
          { label: "Всі статуси", value: "" },
          { label: "Очікує розгляду", value: ComplaintStatus.pending },
          { label: "Розглянуто", value: ComplaintStatus.reviewed },
        ]}
        wrapperClassName="flex-1"
      />
      <TextField
        label="Slug поста"
        value={postSlug}
        onChange={(e) => onPostSlugChange(e.target.value)}
        placeholder="Введіть slug поста..."
        wrapperClassName="flex-1"
        leftIcon={
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        }
      />
    </div>
  );
};

export default ComplaintsFilter;
