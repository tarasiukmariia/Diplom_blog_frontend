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
    <div className="flex flex-col sm:flex-row gap-4 mb-6">
      <Select
        label="Статус"
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        options={[
          { label: "Всі", value: "" },
          { label: "Очікує розгляду", value: ComplaintStatus.pending },
          { label: "Розглянуто", value: ComplaintStatus.reviewed },
        ]}
        className="flex-1"
      />
      <TextField
        label="Slug поста"
        value={postSlug}
        onChange={(e) => onPostSlugChange(e.target.value)}
        placeholder="Введіть slug поста"
        className="flex-1"
      />
    </div>
  );
};

export default ComplaintsFilter;
