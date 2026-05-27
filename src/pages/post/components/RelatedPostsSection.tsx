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

  return (
    <section className="mt-12">
      <AnimateOnView delay={200}>
        <h2 className="text-2xl font-bold text-primary mb-6">
          Також може бути цікаво
        </h2>
      </AnimateOnView>
      {isLoading ? (
        <Loader />
      ) : relatedPosts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedPosts.map((post, i) => (
            <AnimateOnView key={post.id} delay={300 + i * 100}>
              <PostCard
                title={post.title || "Без назви"}
                excerpt={post.excerpt || "Опис відсутній"}
                author={post.author?.username || "Автор невідомий"}
                date={
                  post.date
                    ? new Date(post.date).toLocaleDateString()
                    : "Дата невідома"
                }
                imageUrl={post.imageUrl}
                href={`/post/${post.slug}`}
              />
            </AnimateOnView>
          ))}
        </div>
      ) : (
        <AnimateOnView delay={300}>
          <p className="text-text-muted dark:text-text-muted-dark text-center my-5">
            Немає схожих постів.
          </p>
        </AnimateOnView>
      )}
    </section>
  );
};
