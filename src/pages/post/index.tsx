import MainLayout from "../../layouts/main/MainLayout";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import CommentsSection from "./components/CommentsSection";
import { ShareButton } from "../../components/ShareButton";
import Breadcrumbs from "../../components/ui/Breadcrumbs";
import AnimateOnView from "../../components/AnimateOnView";
import { useEffect, useState } from "react";
import Seo from "../../components/Seo";
import {
  getGetApiPostsModerationQueryKey,
  getGetApiPostsQueryKey,
  getGetApiPostsSlugQueryKey,
  useDeleteApiPostsSlug,
  useGetApiPostsSlug,
} from "../../api/posts/posts";
import { Link, useNavigate, useParams } from "react-router-dom";
import Loader from "../../components/ui/Loader";
import { RelatedPostsSection } from "./components/RelatedPostsSection";
import { useAuthStore } from "../../store/auth";
import { useGetApiUserMe } from "../../api/users/users";
import Button from "../../components/ui/Button";
import toast from "react-hot-toast";
import ComplaintForm from "./components/ComplaintForm";
import Popup from "../../components/ui/Popup";
import { usePostApiComplaints } from "../../api/complaints/complaints";
import { PostStatus, type PostApiComplaintsBodyType } from "../../api/blogAPI.schemas";
import { useScrollParallax } from "../../hooks/useParallax";
import { useReadingTime } from "../../hooks/useReadingTime";
import { useQueryClient } from "@tanstack/react-query";

const ClockIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4Z" />
  </svg>
);

const TrashIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
    <path d="M10 11v6M14 11v6" />
    <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
  </svg>
);

const FlagIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
    <line x1="4" x2="4" y1="22" y2="15" />
  </svg>
);

const PostPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const {
    data: postData,
    isLoading,
    refetch: refetchPost,
  } = useGetApiPostsSlug(slug || "", {
    query: { enabled: !!slug },
  });
  const post = postData?.data;

  const { guestMode } = useAuthStore();
  const { data: userData } = useGetApiUserMe({
    query: { refetchOnWindowFocus: false, enabled: !guestMode },
  });
  const user = userData?.data;

  const userCanDeletePost =
    user && (user.role === "admin" || user.id === post?.author?.id);
  const userCanEditPost =
    user?.role === "writer" && user.id === post?.author?.id;
  const postEditPendingReview = post?.status === PostStatus.pending;
  const complaintsEnabled = !!user && !!post;

  const { mutate: deletePost, isPending: isDeleting } = useDeleteApiPostsSlug({
    mutation: {
      onSuccess: async (_, variables) => {
        queryClient.removeQueries({
          queryKey: getGetApiPostsSlugQueryKey(variables.slug),
        });
        await Promise.all([
          queryClient.invalidateQueries({ queryKey: getGetApiPostsQueryKey() }),
          queryClient.invalidateQueries({
            queryKey: getGetApiPostsModerationQueryKey(),
          }),
        ]);
        toast.success("Пост успішно видалено");
        navigate("/blog", { replace: true });
      },
      onError: () => toast.error("Помилка при видаленні поста"),
    },
  });

  const handleDeletePost = () => {
    if (!post?.slug || isDeleting) {
      return;
    }

    deletePost({ slug: post.slug });
  };

  const { mutate: submitComplaint, isPending: isSubmittingComplaint } =
    usePostApiComplaints({
      mutation: {
        onSuccess: () => {
          toast.success("Скаргу успішно надіслано");
          setComplaintPopupOpen(false);
        },
        onError: () => toast.error("Помилка при надсиланні скарги"),
      },
    });

  const [complaintPopupOpen, setComplaintPopupOpen] = useState(false);

  const handleComplaintSubmit = (data: {
    type: PostApiComplaintsBodyType;
    description?: string;
  }) => {
    if (!post?.id) {
      toast.error("Помилка: неможливо подати скаргу на цей пост.");
      return;
    }
    submitComplaint({ data: { post: post.id, ...data } });
  };

  const readingTime = useReadingTime(post?.content);
  const coverParallax = useScrollParallax<HTMLDivElement>({ speed: 0.3, max: 70 });

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <MainLayout>
      <Seo
        title={post?.title || "Без назви"}
        description={
          post?.content
            ? post.content
                .split("\n")
                .find(
                  (line) =>
                    line && !line.startsWith("#") && !line.startsWith(">")
                )
                ?.slice(0, 150) || post.title
            : "Опис відсутній"
        }
        image={post?.imageUrl}
        url={typeof window !== "undefined" ? window.location.href : undefined}
        type="article"
      />
      <div className="mx-auto w-full max-w-3xl p-0 sm:px-2 lg:max-w-4xl">
        <div className="mb-4 mt-2 flex flex-col flex-wrap gap-3 lg:flex-row lg:items-center lg:justify-between">
          <Breadcrumbs
            items={[
              { label: "Головна", href: "/" },
              { label: "Блог", href: "/blog" },
              { label: post?.title || "Без назви" },
            ]}
          />
          <div className="flex flex-wrap items-center gap-2">
            {userCanDeletePost && (
              <Button
                variant="soft"
                size="sm"
                onClick={handleDeletePost}
                disabled={isDeleting || !post?.slug}
                isLoading={isDeleting}
                leftIcon={<TrashIcon />}
              >
                Видалити
              </Button>
            )}
            {userCanEditPost && post?.slug && !postEditPendingReview && (
              <Button
                variant="soft"
                size="sm"
                onClick={() => navigate(`/post/edit/${post.slug}`)}
                leftIcon={<EditIcon />}
              >
                Редагувати
              </Button>
            )}
            {userCanEditPost && postEditPendingReview && (
              <span className="rounded-full border border-border/30 bg-surface px-3 py-1.5 text-xs font-medium text-text-muted dark:border-border-dark/40 dark:bg-surface-dark dark:text-text-muted-dark">
                Останні зміни очікують на перевірку
              </span>
            )}
            {complaintsEnabled && (
              <Button
                variant="soft"
                size="sm"
                onClick={() => setComplaintPopupOpen(true)}
                leftIcon={<FlagIcon />}
              >
                Поскаржитися
              </Button>
            )}
            <ShareButton href={typeof window !== "undefined" ? window.location.href : ""} size="sm" />
          </div>
        </div>

        {isLoading ? (
          <div className="flex min-h-[50vh] items-center justify-center">
            <Loader size={48} />
          </div>
        ) : post ? (
          <>
            <AnimateOnView delay={0} variant="fade">
              <div className="mb-10 overflow-hidden rounded-3xl border border-border/35 bg-surface shadow-[0_20px_60px_-20px_rgba(0,0,0,0.2)] ring-1 ring-black/5 dark:border-border-dark/40 dark:bg-surface-dark dark:ring-white/5">
                <div
                  ref={coverParallax.ref}
                  className="relative h-72 overflow-hidden sm:h-96"
                >
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                    style={{
                      transform: `translateY(${coverParallax.offset * 0.6}px) scale(1.15)`,
                    }}
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                  />
                  <div className="absolute inset-x-6 bottom-6">
                    <h1 className="font-display text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl">
                      {post.title}
                    </h1>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-white/80">
                      {post.author?.username ? (
                        <Link
                          to={`/artist/${post.author.id}`}
                          className="flex items-center gap-1.5 transition-opacity hover:opacity-80"
                        >
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-[10px] font-semibold uppercase backdrop-blur-sm">
                            {post.author.username.slice(0, 1)}
                          </span>
                          {post.author.username}
                        </Link>
                      ) : (
                        <span className="flex items-center gap-1.5">
                          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-[10px] font-semibold uppercase backdrop-blur-sm">
                            ?
                          </span>
                          Анонім
                        </span>
                      )}
                      <span className="opacity-50">·</span>
                      <span className="italic">
                        {post.date
                          ? new Date(post.date).toLocaleDateString("uk-UA", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })
                          : "Невідома дата"}
                      </span>
                      {readingTime > 0 && (
                        <>
                          <span className="opacity-50">·</span>
                          <span className="flex items-center gap-1.5">
                            <ClockIcon />
                            {readingTime} хв читання
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="p-6 sm:p-10">
                  <div className="prose prose-base max-w-none leading-relaxed text-text dark:text-text-light prose-headings:font-display prose-headings:font-semibold prose-headings:text-primary dark:prose-headings:text-primary-light prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-h4:text-lg prose-h5:text-base prose-h6:text-sm prose-h1:mb-4 prose-h2:mb-3 prose-h3:mb-2 prose-h4:mb-2 prose-h5:mb-1 prose-h6:mb-1 prose-blockquote:border-l-primary prose-blockquote:text-text-muted dark:prose-blockquote:border-l-primary dark:prose-blockquote:text-text-muted-dark prose-pre:bg-[#181818] prose-pre:text-text-light prose-pre:rounded-2xl prose-img:rounded-2xl prose-img:shadow-lg">
                    <ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml>
                      {(post.content || "Без контенту").replace(/\n/g, "\n\n")}
                    </ReactMarkdown>
                  </div>
                </div>
              </div>
            </AnimateOnView>
            <CommentsSection
              comments={post.comments || []}
              postId={post.id || ""}
              user={user}
              refetchPost={refetchPost}
            />
            <RelatedPostsSection postId={post.id || ""} />
          </>
        ) : (
          <AnimateOnView delay={0}>
            <div className="overflow-hidden rounded-3xl border border-border/35 bg-surface shadow-lg dark:border-border-dark/40 dark:bg-surface-dark">
              <div className="p-8 sm:p-12">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-error/80">
                  404 — Не знайдено
                </p>
                <h1 className="mb-4 font-display text-3xl font-semibold text-primary dark:text-primary-light sm:text-4xl">
                  Пост не знайдено
                </h1>
                <p className="mb-6 text-text dark:text-text-light">
                  Вибачте, але пост, який ви шукаєте, не існує або був
                  видалений.
                </p>
                <Button onClick={() => navigate("/blog")} variant="outline" className="rounded-full px-6">
                  ← Повернутися до блогу
                </Button>
              </div>
            </div>
          </AnimateOnView>
        )}

        <Popup
          open={complaintPopupOpen}
          onClose={() => setComplaintPopupOpen(false)}
        >
          <ComplaintForm
            onSubmit={handleComplaintSubmit}
            onCancel={() => setComplaintPopupOpen(false)}
            isLoading={isSubmittingComplaint}
          />
        </Popup>
      </div>
    </MainLayout>
  );
};

export default PostPage;
