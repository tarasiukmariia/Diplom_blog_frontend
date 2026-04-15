import Textarea from "../../../components/ui/Textarea";
import Button from "../../../components/ui/Button";
import type { Comment, User } from "../../../api/blogAPI.schemas";
import {
  useDeleteApiCommentsCommentId,
  usePostApiComments,
} from "../../../api/comments/comments";
import Loader from "../../../components/ui/Loader";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import { useAuthStore } from "../../../store/auth";
import AnimateOnView from "../../../components/AnimateOnView";

interface CommentsSectionProps {
  postId: string;
  comments: Comment[];
  refetchPost: () => void;
  user?: User;
}

const CommentsSection = ({
  postId,
  comments,
  refetchPost,
  user,
}: CommentsSectionProps) => {
  const [commentInput, setCommentInput] = useState("");
  const [loadingCommentsIds, setLoadingCommentsIds] = useState<string[]>([]);

  const { accessToken } = useAuthStore();

  const { isPending, mutate: postComment } = usePostApiComments({
    mutation: {
      onSuccess: () => {
        refetchPost();
        toast.success("Коментар успішно додано");
      },
      onError: () => {
        toast.error("Помилка при надсиланні коментаря");
      },
    },
  });

  const { mutate: deleteComment } = useDeleteApiCommentsCommentId({
    mutation: {
      onSuccess: (_, { commentId }) => {
        refetchPost();
        toast.success("Коментар видалено");
        setLoadingCommentsIds((prev) => prev.filter((id) => id !== commentId));
      },
      onError: (_, { commentId }) => {
        toast.error("Помилка при видаленні коментаря");
        setLoadingCommentsIds((prev) => prev.filter((id) => id !== commentId));
      },
    },
  });

  const handleCommentInputChange = (
    e: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setCommentInput(e.target.value);
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentInput) {
      postComment({ data: { content: commentInput, postId } });
      setCommentInput("");
    }
  };

  const handleDeleteComment = (commentId: string | undefined) => {
    if (!commentId) return;
    setLoadingCommentsIds((prev) => [...prev, commentId]);
    deleteComment({ commentId });
  };

  return (
    <AnimateOnView delay={100}>
      <section className="mt-16">
        <h3 className="text-xl font-bold text-primary mb-4">Коментарі</h3>
        <div className="space-y-6">
          {comments.map((c) => (
            <div
              key={c.id}
              className="bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-lg p-4"
            >
              {c.id && loadingCommentsIds.includes(c.id) ? (
                <Loader />
              ) : (
                <>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-text dark:text-text-light">
                      {c.author?.username || "Анонім"}
                    </span>
                    <span className="text-xs text-text-muted dark:text-text-muted-dark italic">
                      {c.createdAt
                        ? new Date(c.createdAt).toLocaleDateString()
                        : "Невідомо"}
                    </span>
                    {user && user.role === "admin" && (
                      <Button
                        onClick={() => handleDeleteComment(c.id)}
                        className="ml-auto text-text-muted dark:text-text-muted-dark hover:text-primary dark:hover:text-primary focus:outline-none"
                        aria-label="Видалити коментар"
                        variant="ghost"
                      >
                        ✕
                      </Button>
                    )}
                  </div>
                  <div className="text-text dark:text-text-light">
                    {c.content}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
        {accessToken ? (
          <form
            className="mt-8 flex flex-col gap-3"
            onSubmit={handlePostComment}
          >
            <Textarea
              minLength={0}
              className=""
              textareaClassName="min-h-[80px] resize-none rounded-lg border border-border dark:border-border-dark bg-surface dark:bg-surface-dark p-3 text-text dark:text-text-light focus:outline-none focus:border-primary"
              placeholder="Залиште свій коментар..."
              value={commentInput}
              onChange={handleCommentInputChange}
            />
            <Button className="self-end" type="submit" disabled={isPending}>
              {isPending ? <Loader size={16} color="#f3f4f6" /> : "Надіслати"}
            </Button>
          </form>
        ) : (
          <div className="mt-8 text-center">
            <p className="text-text-muted dark:text-text-muted-dark mb-4">
              Щоб залишити коментар, будь ласка, увійдіть у свій акаунт.
            </p>
            <Link to="/login">
              <Button variant="primary">Логін</Button>
            </Link>
          </div>
        )}
      </section>
    </AnimateOnView>
  );
};

export default CommentsSection;
