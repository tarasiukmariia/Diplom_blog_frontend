import { Link } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import AnimateOnView from "../../components/AnimateOnView";
import Button from "../../components/ui/Button";
import Loader from "../../components/ui/Loader";
import MainLayout from "../../layouts/main/MainLayout";
import Seo from "../../components/Seo";
import withAuth from "../../hocs/withAuth";
import {
  getGetApiPostsModerationQueryKey,
  useGetApiPostsModeration,
  usePatchApiPostsSlugStatus,
} from "../../api/posts/posts";
import {
  PatchApiPostsSlugStatusBodyStatus,
  PostStatus,
} from "../../api/blogAPI.schemas";

const ModerationPage = () => {
  const queryClient = useQueryClient();
  const moderationParams = { status: PostStatus.pending, limit: 50 };
  const { data, isLoading } = useGetApiPostsModeration(moderationParams, {
    query: { refetchOnWindowFocus: false },
  });
  const posts = data?.data.posts || [];

  const { mutate: updateStatus, isPending } = usePatchApiPostsSlugStatus({
    mutation: {
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: getGetApiPostsModerationQueryKey(moderationParams),
        });
      },
      onError: () => toast.error("Не вдалося оновити статус поста"),
    },
  });

  const handleStatusChange = (
    slug: string | undefined,
    status: PatchApiPostsSlugStatusBodyStatus,
  ) => {
    if (!slug) return;

    updateStatus(
      { slug, data: { status } },
      {
        onSuccess: () =>
          toast.success(
            status === PatchApiPostsSlugStatusBodyStatus.approved
              ? "Пост затверджено"
              : "Пост відхилено",
          ),
      },
    );
  };

  return (
    <MainLayout>
      <Seo
        title="Модерація постів | GlowHub"
        description="Переглядайте та затверджуйте пости перед публікацією."
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />
      <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <AnimateOnView delay={0}>
          <div className="mb-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary/80 dark:text-primary-light/80">
              Адмін-панель
            </p>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-primary dark:text-primary-light sm:text-4xl">
              Пости на затвердження
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-muted dark:text-text-muted-dark">
              Нові пости авторів не з'являються у блозі, доки адмін не
              затвердить їх тут.
            </p>
          </div>
        </AnimateOnView>

        {isLoading ? (
          <div className="flex justify-center py-16">
            <Loader size={36} />
          </div>
        ) : posts.length === 0 ? (
          <AnimateOnView>
            <div className="rounded-2xl border border-dashed border-border/40 py-16 text-center dark:border-border-dark/50">
              <p className="text-lg text-text-muted dark:text-text-muted-dark">
                Немає постів, які очікують на затвердження
              </p>
            </div>
          </AnimateOnView>
        ) : (
          <div className="space-y-4">
            {posts.map((post, index) => (
              <AnimateOnView key={post.id || post.slug} delay={(index % 5) * 60}>
                <article className="rounded-2xl border border-border/30 bg-surface p-5 shadow-sm dark:border-border-dark/40 dark:bg-surface-dark">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-text-muted dark:text-text-muted-dark">
                        <span className="rounded-full border border-primary/25 bg-primary-light/20 px-2.5 py-1 font-semibold uppercase tracking-wider text-primary dark:border-primary/35 dark:bg-primary/15 dark:text-primary-light">
                          Очікує
                        </span>
                        <span>{post.author?.username || "Автор невідомий"}</span>
                        {post.date && (
                          <>
                            <span aria-hidden>·</span>
                            <span>
                              {new Date(post.date).toLocaleDateString("uk-UA")}
                            </span>
                          </>
                        )}
                      </div>
                      <h2 className="font-display text-xl font-semibold text-text dark:text-text-light">
                        {post.title || "Без назви"}
                      </h2>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-text-muted dark:text-text-muted-dark">
                        {post.excerpt || "Опис відсутній"}
                      </p>
                      {post.slug && (
                        <Link
                          to={`/post/${post.slug}`}
                          className="mt-3 inline-flex text-sm font-medium text-primary hover:text-primary-hover dark:text-primary-light"
                        >
                          Переглянути пост
                        </Link>
                      )}
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant="primary"
                        disabled={isPending}
                        onClick={() =>
                          handleStatusChange(
                            post.slug,
                            PatchApiPostsSlugStatusBodyStatus.approved,
                          )
                        }
                      >
                        Затвердити
                      </Button>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        disabled={isPending}
                        onClick={() =>
                          handleStatusChange(
                            post.slug,
                            PatchApiPostsSlugStatusBodyStatus.rejected,
                          )
                        }
                      >
                        Відхилити
                      </Button>
                    </div>
                  </div>
                </article>
              </AnimateOnView>
            ))}
          </div>
        )}
      </section>
    </MainLayout>
  );
};

const AuthenticatedModerationPage = withAuth(ModerationPage, ["admin"]);

export default AuthenticatedModerationPage;
