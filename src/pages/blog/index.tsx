import { useState, useEffect, useRef } from "react";
import MainLayout from "../../layouts/main/MainLayout";
import PostCard from "../../components/PostCard";
import AnimateOnView from "../../components/AnimateOnView";
import FilterSort from "./components/FilterSort";
import Loader from "../../components/ui/Loader";
import Seo from "../../components/Seo";
import { useGetApiPosts } from "../../api/posts/posts";
import { GetApiPostsSort } from "../../api/blogAPI.schemas";
import type { Post } from "../../api/blogAPI.schemas";
import useDebounce from "../../hooks/useDebounce";
import { useAuthStore } from "../../store/auth";
import { useGetApiUserMe } from "../../api/users/users";

const BlogPage = () => {
  const [search, setSearch] = useState("");
  const [author, setAuthor] = useState("");
  const [sort, setSort] = useState<GetApiPostsSort>("date-desc");
  const [page, setPage] = useState(1);
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [totalPosts, setTotalPosts] = useState(0);

  const debouncedSearch = useDebounce(search, 300);
  const debouncedAuthor = useDebounce(author, 300);

  const { guestMode } = useAuthStore();

  const { data: userData } = useGetApiUserMe({
    query: {
      refetchOnWindowFocus: false,
      enabled: !guestMode,
    },
  });

  const user = userData?.data;

  const {
    data: postsData,
    isFetching: isLoading,
    error,
    refetch,
  } = useGetApiPosts({
    search: debouncedSearch,
    author: debouncedAuthor,
    sort,
    page,
    limit: 10,
  });

  const hasMore = !!totalPosts && allPosts.length < totalPosts;

  useEffect(() => {
    const posts = postsData?.data.posts || [];
    const total = postsData?.data.total || 0;
    setTotalPosts(total);

    if (!posts.length && page !== 1) {
      return;
    }
    if (page === 1) {
      setAllPosts(posts);
    } else {
      setAllPosts((prevPosts) => [...prevPosts, ...posts]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [postsData]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, debouncedAuthor, sort]);

  const observer = useRef<IntersectionObserver | null>(null);
  const lastPostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isLoading || !hasMore) return;

    const callback = (entries: IntersectionObserverEntry[]) => {
      if (entries[0].isIntersecting) {
        setPage((prevPage) => prevPage + 1);
      }
    };

    if (observer.current) observer.current.disconnect();

    observer.current = new IntersectionObserver(callback);
    if (lastPostRef.current) observer.current.observe(lastPostRef.current);

    return () => {
      if (observer.current) observer.current.disconnect();
    };
  }, [isLoading, hasMore, lastPostRef]);

  const handleReset = () => {
    setSearch("");
    setAuthor("");
    setSort("date-desc");
    setPage(1);
    setAllPosts([]);
    refetch();
  };

  return (
    <MainLayout>
      <Seo
        title="Блог | Візажист Марія"
        description="Читайте корисні статті, поради, огляди та тренди макіяжу від професійного візажиста Марії."
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />
      <div className="max-w-screen-2xl mx-auto p-4 pb-20">
        <FilterSort
          search={search}
          author={author}
          sort={sort as string}
          onSearchChange={setSearch}
          onAuthorChange={setAuthor}
          onSortChange={(value) => setSort(value as GetApiPostsSort)}
          onReset={handleReset}
          user={user}
        />
        {isLoading && !allPosts.length ? (
          <div className="flex justify-center items-center min-h-[200px]">
            <Loader size={48} />
          </div>
        ) : error ? (
          <div className="text-center text-red-500 text-lg py-16">
            Помилка завантаження постів
          </div>
        ) : allPosts.length === 0 ? (
          <div className="text-center text-text-muted text-lg py-16">
            Пости не знайдено
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-fr">
            {allPosts.map((post, idx) => (
              <AnimateOnView key={post.slug} delay={(idx % 3) * 100}>
                <PostCard
                  title={post.title || "Без назви"}
                  excerpt={post.excerpt || "Опис відсутній"}
                  author={post.author?.username || "Автор невідомий"}
                  href={`/post/${post.slug}`}
                  imageUrl={post.imageUrl || "https://picsum.photos/200/300"}
                  date={
                    post.date
                      ? new Date(post.date).toLocaleDateString()
                      : "Дата невідома"
                  }
                />
              </AnimateOnView>
            ))}
          </div>
        )}
        {allPosts.length > 0 && (hasMore || isLoading) && (
          <>
            <div
              className="flex justify-center items-center pt-20"
              ref={lastPostRef}
            >
              <Loader size={24} />
            </div>
          </>
        )}
      </div>
    </MainLayout>
  );
};

export default BlogPage;
