import { useGetApiPostsIdRelated } from "../../../api/posts/posts";
import AnimateOnView from "../../../components/AnimateOnView";
import PostCard from "../../../components/PostCard";
import Loader from "../../../components/ui/Loader";

interface RelatedPostsSectionProps {
  postId: string;
}

export const RelatedPostsSection = ({ postId }: RelatedPostsSectionProps) => {
  const { data, isLoading } = useGetApiPostsIdRelated(postId);
  const relatedPosts = data?.data || [];

  if (isLoading) {
    return (
      <section className="mt-14 sm:mt-16">
        <div className="mb-8 h-8 w-64 rounded-xl shimmer-skeleton" />
        <div className="flex justify-center py-6">
          <Loader />
        </div>
      </section>
    );
  }

  if (!relatedPosts.length) return null;

  return (
    <section className="mt-14 sm:mt-16">
      <AnimateOnView delay={0}>
        <div className="mb-8 flex items-baseline gap-3">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-primary dark:text-primary-light sm:text-3xl">
            Також може бути цікаво
          </h2>
          <span className="text-sm text-text-muted dark:text-text-muted-dark">
            {relatedPosts.length} пост{relatedPosts.length !== 1 ? "и" : ""}
          </span>
        </div>
      </AnimateOnView>
      <div className="grid auto-rows-fr grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {relatedPosts.map((post, i) => (
          <AnimateOnView key={post.id} delay={i * 100} variant="slide-up">
            <PostCard
              title={post.title || "Без назви"}
              excerpt={post.excerpt || "Опис відсутній"}
              author={post.author?.username || "Автор невідомий"}
              date={
                post.date
                  ? new Date(post.date).toLocaleDateString("uk-UA", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })
                  : "Дата невідома"
              }
              imageUrl={post.imageUrl}
              href={`/post/${post.slug}`}
            />
          </AnimateOnView>
        ))}
      </div>
    </section>
  );
};
