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
        setCommentInput("");
        toast.success("Коментар успішно додано");
      },
      onError: () => toast.error("Помилка при надсиланні коментаря"),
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

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (commentInput.trim()) {
      postComment({ data: { content: commentInput.trim(), postId } });
    }
  };

  const handleDeleteComment = (commentId: string | undefined) => {
    if (!commentId) return;
    setLoadingCommentsIds((prev) => [...prev, commentId]);
    deleteComment({ commentId });
  };

  return (
    <AnimateOnView delay={100}>
      <section className="mt-16 sm:mt-20">
        <div className="mb-6 flex items-center gap-3">
          <h3 className="font-display text-xl font-semibold text-primary dark:text-primary-light sm:text-2xl">
            Коментарі
          </h3>
          {comments.length > 0 && (
            <span className="inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-primary-light/30 px-2 text-xs font-semibold text-primary dark:bg-primary/20 dark:text-primary-light">
              {comments.length}
            </span>
          )}
        </div>

        {comments.length > 0 ? (
          <div className="space-y-4">
            {comments.map((c, idx) => (
              <AnimateOnView key={c.id} delay={idx * 60} variant="slide-up">
                <div className="group relative rounded-2xl border border-border/30 bg-surface p-5 shadow-sm transition-shadow hover:shadow-md dark:border-border-dark/40 dark:bg-surface-dark">
                  {c.id && loadingCommentsIds.includes(c.id) ? (
                    <div className="flex h-12 items-center justify-center">
                      <Loader size={24} />
                    </div>
                  ) : (
                    <>
                      <div className="mb-2 flex items-center gap-2.5">
                        {c.author?.avatar ? (
                          <img
                            src={c.author.avatar}
                            alt={c.author.username || "Автор коментаря"}
                            className="h-8 w-8 shrink-0 rounded-full object-cover"
                          />
                        ) : (
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary-light/50 to-primary/30 text-sm font-semibold uppercase text-primary dark:from-primary/40 dark:to-primary/20 dark:text-primary-light">
                            {(c.author?.username || "А").slice(0, 1)}
                          </span>
                        )}
                        <div className="flex flex-1 flex-wrap items-baseline gap-2">
                          <span className="font-semibold text-text dark:text-text-light">
                            {c.author?.username || "Анонім"}
                          </span>
                          <span className="text-xs text-text-muted dark:text-text-muted-dark">
                            {c.createdAt
                              ? new Date(c.createdAt).toLocaleDateString("uk-UA", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })
                              : "Невідомо"}
                          </span>
                        </div>
                        {user && user.role === "admin" && (
                          <button
                            type="button"
                            onClick={() => handleDeleteComment(c.id)}
                            className="ml-auto hidden h-8 w-8 cursor-pointer items-center justify-center rounded-full text-text-muted/60 transition-all hover:bg-error/10 hover:text-error group-hover:flex dark:text-text-muted-dark/60 dark:hover:bg-error/15"
                            aria-label="Видалити коментар"
                          >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                              <path d="M9 6V4h6v2" />
                            </svg>
                          </button>
                        )}
                      </div>
                      <p className="pl-[2.625rem] leading-relaxed text-text dark:text-text-light">
                        {c.content}
                      </p>
                    </>
                  )}
                </div>
              </AnimateOnView>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border/40 py-10 text-center dark:border-border-dark/50">
            <p className="text-text-muted dark:text-text-muted-dark">
              Коментарів поки немає. Станьте першим!
            </p>
          </div>
        )}

        {accessToken ? (
          <form className="mt-8 flex flex-col gap-3" onSubmit={handlePostComment}>
            <Textarea
              minLength={1}
              textareaClassName="min-h-[100px] resize-none"
              placeholder="Залиште свій коментар..."
              value={commentInput}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                setCommentInput(e.target.value)
              }
            />
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-text-muted dark:text-text-muted-dark">
                {commentInput.length > 0 && `${commentInput.length} символів`}
              </p>
              <Button
                type="submit"
                disabled={isPending || !commentInput.trim()}
                isLoading={isPending}
                rightIcon={
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="m22 2-7 20-4-9-9-4Z" />
                    <path d="M22 2 11 13" />
                  </svg>
                }
              >
                Надіслати
              </Button>
            </div>
          </form>
        ) : (
          <div className="mt-8 rounded-2xl border border-border/30 bg-secondary/40 p-6 text-center dark:border-border-dark/40 dark:bg-primary/5">
            <p className="mb-4 text-text-muted dark:text-text-muted-dark">
              Щоб залишити коментар, будь ласка, увійдіть у свій акаунт.
            </p>
            <Link to="/login">
              <Button>Увійти</Button>
            </Link>
          </div>
        )}
      </section>
    </AnimateOnView>
  );
};

export default CommentsSection;
