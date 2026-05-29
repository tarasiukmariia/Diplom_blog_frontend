import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Button from "../../../components/ui/Button";
import Textarea from "../../../components/ui/Textarea";
import Select from "../../../components/ui/Select";
import { PostApiComplaintsBodyType } from "../../../api/blogAPI.schemas";
import Loader from "../../../components/ui/Loader";

interface ComplaintFormProps {
  onSubmit: (data: {
    type: PostApiComplaintsBodyType;
    description?: string;
  }) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

const schema = z.object({
  type: z.enum(
    Object.values(PostApiComplaintsBodyType) as [
      "inappropriateContent",
      "spam",
      "harassment",
      "other",
    ]
  ),
  description: z.string().optional(),
});

type ComplaintFormValues = z.infer<typeof schema>;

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

  const handleFormSubmit = (data: ComplaintFormValues) => {
    onSubmit({ ...data });
  };

  return (
    <div className="p-4 bg-surface dark:bg-surface-dark rounded-lg shadow-md w-full">
      <h2 className="text-xl font-bold mb-4">Поскаржитися на пост</h2>
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <div className="mb-4">
          <Select
            label="Тип скарги"
            options={[
              {
                label: "Неприйнятний контент",
                value: PostApiComplaintsBodyType.inappropriateContent,
              },
              { label: "Спам", value: PostApiComplaintsBodyType.spam },
              { label: "Образи", value: PostApiComplaintsBodyType.harassment },
              { label: "Інше", value: PostApiComplaintsBodyType.other },
            ]}
            error={errors.type?.message}
            {...register("type")}
          />
        </div>
        <div className="mb-4">
          <Textarea
            id="description"
            {...register("description")}
            placeholder="Додайте деталі вашої скарги"
          />
        </div>
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onCancel}>
            Скасувати
          </Button>
          <Button type="submit">
            {isLoading ? <Loader color="#f3f4f6" /> : "Надіслати"}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default ComplaintForm;
