import React from "react";
import Button from "../../../components/ui/Button";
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
import Loader from "../../../components/ui/Loader";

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
          toast.success("Скаргу успішно оновлено");
        },
        onError: () => {
          toast.error("Помилка при оновленні статусу скарги");
        },
      },
    });

  const { mutate: deleteComplaint, isPending: isDeleting } =
    useDeleteApiComplaintsId({
      mutation: {
        onSuccess: () => {
          toast.success("Скаргу успішно видалено");
          removeFromList(complaintId);
        },
        onError: () => {
          toast.error("Помилка при видаленні скарги");
        },
      },
    });

  const handleCheckComplaint = () => {
    updateComplaintStatus({
      id: complaintId,
      data: {
        status: ComplaintStatus.reviewed,
      },
    });
  };

  const handleDeleteComplaint = () => {
    deleteComplaint({
      id: complaintId,
    });
  };

  return (
    <div className="p-6 bg-surface shadow-sm border border-transparent rounded-[8px] transition-all duration-300 hover:shadow-md hover:border-primary dark:bg-surface-dark dark:shadow-[0_1px_6px_0_rgba(164,143,122,0.10)] dark:hover:shadow-[0_2px_12px_0_rgba(164,143,122,0.15)] dark:hover:border-primary w-full flex flex-col sm:flex-row gap-4">
      <div className="flex-1">
        <h3 className="text-lg sm:text-xl font-bold text-primary mb-2 dark:text-primary">
          Скарга на пост: <span className="break-words">{postSlug}</span>
        </h3>
        <p className="text-sm text-text-muted dark:text-text-muted-dark mb-2">
          Тип: {type}
        </p>
        {description && (
          <p className="text-sm text-text-muted dark:text-text-muted-dark mb-2">
            Опис: {description}
          </p>
        )}
        <p className="text-sm text-text-muted dark:text-text-muted-dark mb-2">
          Статус:{" "}
          <span className="text-primary">
            {status === "pending" ? "Очікує розгляду" : "Розглянуто"}
          </span>
        </p>
        <p className="text-xs text-text-muted dark:text-text-muted-dark italic">
          Створено: {createdAt}
        </p>
      </div>
      <div className="flex flex-col md:flex-row items-start md:items-center gap-2 mt-4 md:mt-0">
        {status === ComplaintStatus.pending && (
          <Button
            variant="outline"
            onClick={handleCheckComplaint}
            className="w-full md:w-auto"
          >
            {isUpdatingStatus ? <Loader /> : "Переглянути"}
          </Button>
        )}
        <Button
          variant="ghost"
          onClick={handleDeleteComplaint}
          className="w-full md:w-auto"
        >
          {isDeleting ? <Loader /> : "Видалити"}
        </Button>
        <Button
          variant="ghost"
          onClick={() => setSlugSearch(postSlug)}
          className="w-full md:w-auto"
        >
          Шукати за slug
        </Button>
      </div>
    </div>
  );
};

export default ComplaintCard;
