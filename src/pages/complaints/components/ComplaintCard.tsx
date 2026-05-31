import React from "react";
import Button from "../../../components/ui/Button";
import Badge from "../../../components/ui/Badge";
import {
  ComplaintStatus,
  type ComplaintType,
} from "../../../api/blogAPI.schemas";
import { useNavigate } from "react-router-dom";
import {
  useDeleteApiComplaintsId,
  usePatchApiComplaintsId,
} from "../../../api/complaints/complaints";
import toast from "react-hot-toast";

const typeLabels: Record<string, string> = {
  inappropriateContent: "Неприйнятний контент",
  spam: "Спам",
  harassment: "Образи",
  other: "Інше",
};

interface ComplaintCardProps {
  postSlug: string;
  type: ComplaintType;
  description?: string;
  status: ComplaintStatus;
  createdAt: string;
  complaintId: string;
  setSlugSearch: (value: string) => void;
  removeFromList: (id: string) => void;
}

const ComplaintCard: React.FC<ComplaintCardProps> = ({
  postSlug,
  type,
  description,
  status,
  createdAt,
  complaintId,
  setSlugSearch,
  removeFromList,
}) => {
  const navigate = useNavigate();

  const { mutate: updateComplaintStatus, isPending: isUpdatingStatus } =
    usePatchApiComplaintsId({
      mutation: {
        onSuccess: () => {
          navigate(`/post/${postSlug}`);
          toast.success("Скаргу переглянуто");
        },
        onError: () => toast.error("Помилка при оновленні статусу скарги"),
      },
    });

  const { mutate: deleteComplaint, isPending: isDeleting } =
    useDeleteApiComplaintsId({
      mutation: {
        onSuccess: () => {
          toast.success("Скаргу видалено");
          removeFromList(complaintId);
        },
        onError: () => toast.error("Помилка при видаленні скарги"),
      },
    });

  return (
    <div className="flex w-full flex-col gap-5 rounded-2xl border border-border/25 bg-surface p-5 shadow-sm ring-1 ring-black/5 transition-all duration-300 hover:border-primary/35 hover:shadow-md dark:border-border-dark/35 dark:bg-surface-dark dark:ring-white/5 sm:flex-row sm:gap-6 sm:p-6">
      <div className="min-w-0 flex-1">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <h3 className="font-display text-base font-semibold text-primary dark:text-primary-light sm:text-lg">
            Скарга на пост:
          </h3>
          <button
            type="button"
            onClick={() => setSlugSearch(postSlug)}
            className="cursor-pointer break-all rounded-lg bg-primary-light/20 px-2 py-0.5 font-mono text-sm text-primary transition-colors hover:bg-primary-light/40 dark:bg-primary/15 dark:text-primary-light dark:hover:bg-primary/25"
          >
            {postSlug}
          </button>
        </div>
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <Badge color={status === ComplaintStatus.pending ? "error" : "success"}>
            {status === ComplaintStatus.pending ? "Очікує розгляду" : "Розглянуто"}
          </Badge>
          <Badge color="muted">{typeLabels[type] || type}</Badge>
        </div>
        {description && (
          <p className="mb-2 text-sm leading-relaxed text-text-muted dark:text-text-muted-dark">
            {description}
          </p>
        )}
        <p className="text-xs italic text-text-muted/70 dark:text-text-muted-dark/70">
          {createdAt}
        </p>
      </div>
      <div className="flex shrink-0 flex-row flex-wrap items-start gap-2 sm:flex-col sm:items-end">
        {status === ComplaintStatus.pending && (
          <Button
            size="sm"
            variant="outline"
            onClick={() =>
              updateComplaintStatus({
                id: complaintId,
                data: { status: ComplaintStatus.reviewed },
              })
            }
            isLoading={isUpdatingStatus}
            disabled={isUpdatingStatus}
          >
            Переглянути
          </Button>
        )}
        <Button
          size="sm"
          variant="soft"
          onClick={() => navigate(`/post/${postSlug}`)}
        >
          До поста
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => deleteComplaint({ id: complaintId })}
          isLoading={isDeleting}
          disabled={isDeleting}
        >
          Видалити
        </Button>
      </div>
    </div>
  );
};

export default ComplaintCard;
