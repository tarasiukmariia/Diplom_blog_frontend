import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "../../../components/ui/Button";
import Textarea from "../../../components/ui/Textarea";
import Select from "../../../components/ui/Select";
import { ComplaintType } from "../../../api/blogAPI.schemas";
interface ComplaintFormProps {
  onSubmit: (data: { type: ComplaintType; description?: string }) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

const schema = z.object({
  type: z.enum(
    Object.values(ComplaintType) as [
      "inappropriateContent",
      "spam",
      "harassment",
      "other",
    ]
  ),
  description: z.string().optional(),
});

type ComplaintFormValues = z.infer<typeof schema>;

const typeOptions = [
  { label: "Неприйнятний контент", value: ComplaintType.inappropriateContent },
  { label: "Спам", value: ComplaintType.spam },
  { label: "Образи та погрози", value: ComplaintType.harassment },
  { label: "Інше", value: ComplaintType.other },
];

const ComplaintForm: React.FC<ComplaintFormProps> = ({
  onSubmit,
  onCancel,
  isLoading,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ComplaintFormValues>({
    resolver: zodResolver(schema),
  });

  return (
    <div className="w-full max-w-lg rounded-3xl border border-border/35 bg-surface p-6 shadow-2xl dark:border-border-dark/40 dark:bg-surface-dark sm:p-8">
      <div className="mb-6">
        <h2 className="font-display text-2xl font-semibold text-primary dark:text-primary-light">
          Поскаржитися на пост
        </h2>
        <p className="mt-1 text-sm text-text-muted dark:text-text-muted-dark">
          Оберіть причину та, якщо потрібно, додайте деталі. Ми розглянемо
          скаргу якнайшвидше.
        </p>
      </div>
      <form onSubmit={handleSubmit((data) => onSubmit(data))} className="flex flex-col gap-5">
        <Select
          label="Тип скарги"
          options={typeOptions}
          error={errors.type?.message}
          {...register("type")}
        />
        <Textarea
          label="Опис (необов'язково)"
          placeholder="Додайте деталі вашої скарги..."
          rows={4}
          {...register("description")}
        />
        <div className="flex justify-end gap-3">
          <Button type="button" variant="soft" onClick={onCancel}>
            Скасувати
          </Button>
          <Button type="submit" disabled={isLoading} isLoading={isLoading}>
            Надіслати скаргу
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ComplaintForm;
