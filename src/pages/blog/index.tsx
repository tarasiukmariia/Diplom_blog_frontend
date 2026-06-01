import { useState, useEffect, useMemo, useRef } from "react";
import { Link, useSearchParams } from "react-router-dom";
import MainLayout from "../../layouts/main/MainLayout";
import PostCard from "../../components/PostCard";
import AnimateOnView from "../../components/AnimateOnView";
import FilterSort from "./components/FilterSort";
import { PostCardSkeleton } from "../../components/ui/Skeleton";
import Loader from "../../components/ui/Loader";
import Seo from "../../components/Seo";
import Button from "../../components/ui/Button";
import { useGetApiPosts } from "../../api/posts/posts";
import { GetApiPostsSort, UserRole } from "../../api/blogAPI.schemas";
import type { Post } from "../../api/blogAPI.schemas";
import useDebounce from "../../hooks/useDebounce";
import { useAuthStore } from "../../store/auth";
import { useGetApiUserMe } from "../../api/users/users";
import { useGetApiArtists } from "../../api/artists/artists";
import { defaultPostCardImage } from "../../constants/unsplashPlaceholders";

const BlogPage = () => {
  const [searchParams] = useSearchParams();
  const authorIdFromUrl = searchParams.get("authorId") || "";
  const [search, setSearch] = useState("");
  const [authorId, setAuthorId] = useState(authorIdFromUrl);
  const [authorName, setAuthorName] = useState("");
  const [sort, setSort] = useState<GetApiPostsSort>("date-desc");
  const [page, setPage] = useState(1);
  const [allPosts, setAllPosts] = useState<Post[]>([]);
  const [totalPosts, setTotalPosts] = useState(0);

  const debouncedSearch = useDebounce(search, 300);
  const debouncedAuthorName = useDebounce(authorName, 300);

  const { guestMode } = useAuthStore();

  const { data: userData } = useGetApiUserMe({
    query: {
      refetchOnWindowFocus: false,
      enabled: !guestMode,
    },
  });

  const user = userData?.data;
  const { data: artistsData } = useGetApiArtists();
  const authors = useMemo(
    () => (artistsData?.data || []).filter((artist) => artist.role === UserRole.writer),
    [artistsData],
  );

  useEffect(() => {
    setAuthorId(authorIdFromUrl);
    if (!authorIdFromUrl) {
      setAuthorName("");
    }
  }, [authorIdFromUrl]);

  useEffect(() => {
    if (!authorIdFromUrl) return;

    const author = authors.find((item) => item.id === authorIdFromUrl);
    if (author?.username) {
      setAuthorName(author.username);
    }
  }, [authorIdFromUrl, authors]);

  const matchingAuthorIds = useMemo(() => {
    const normalizedAuthorName = debouncedAuthorName.trim().toLowerCase();
    if (!normalizedAuthorName || authorId) return [];

    return authors
      .filter((author) =>
        author.username?.toLowerCase().includes(normalizedAuthorName),
      )
      .map((author) => author.id)
      .filter((id): id is string => Boolean(id));
  }, [authorId, authors, debouncedAuthorName]);

  const noAuthorMatches =
    !!debouncedAuthorName.trim() && !authorId && matchingAuthorIds.length === 0;

  const {
    data: postsData,
    isFetching: isLoading,
    error,
    refetch,
  } = useGetApiPosts({
    search: debouncedSearch,
    authorId: authorId || undefined,
    authorIds:
      !authorId && matchingAuthorIds.length > 0
        ? matchingAuthorIds.join(",")
        : undefined,
    sort,
    page,
    limit: 10,
  }, {
    query: { enabled: !noAuthorMatches },
  });

  const hasMore = !!totalPosts && allPosts.length < totalPosts;

  useEffect(() => {
    if (noAuthorMatches) {
      setTotalPosts(0);
      setAllPosts([]);
      return;
    }

    const posts = postsData?.data.posts || [];
    const total = postsData?.data.total || 0;
    setTotalPosts(total);
    if (!posts.length && page !== 1) return;
    if (page === 1) {
      setAllPosts(posts);
    } else {
      setAllPosts((prev) => [...prev, ...posts]);
    }
  }, [noAuthorMatches, postsData, page]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, authorId, matchingAuthorIds, sort]);

  const observer = useRef<IntersectionObserver | null>(null);
  const lastPostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isLoading || !hasMore) return;
    const callback = (entries: IntersectionObserverEntry[]) => {
      if (entries[0].isIntersecting) setPage((prev) => prev + 1);
    };
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(callback);
    if (lastPostRef.current) observer.current.observe(lastPostRef.current);
    return () => { if (observer.current) observer.current.disconnect(); };
  }, [isLoading, hasMore]);

  const handleReset = () => {
    setSearch("");
    setAuthorId("");
    setAuthorName("");
    setSort("date-desc");
    setPage(1);
    setAllPosts([]);
    refetch();
  };

  const handleAuthorNameChange = (value: string) => {
    setAuthorName(value);
    setAuthorId("");
  };

  const handleAuthorSelect = (id: string, name: string) => {
    setAuthorId(id);
    setAuthorName(name);
  };

  const isInitialLoad = isLoading && !allPosts.length;

  return (
    <MainLayout>
      <Seo
        title="Блог | GlowHub"
        description="Читайте корисні статті, поради, огляди та тренди макіяжу від професійного візажиста Марії."
        image={defaultPostCardImage}
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />
      <section className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden border-b border-border/20 bg-surface py-14 text-center dark:border-border-dark/25 dark:bg-surface-dark sm:py-20">
        <div className="page-hero-gradient pointer-events-none absolute inset-0 opacity-70" />
        <div aria-hidden className="pointer-events-none absolute -left-20 top-1/4 h-56 w-56 rounded-full bg-primary-light/30 blur-3xl dark:bg-primary/20" style={{ animation: "blob 16s ease-in-out infinite" }} />
        <div aria-hidden className="pointer-events-none absolute -right-10 bottom-0 h-48 w-48 rounded-full bg-primary/15 blur-3xl" style={{ animation: "blob 20s ease-in-out infinite reverse" }} />
        <div className="relative z-[1] mx-auto max-w-3xl px-4 sm:px-6">
          <AnimateOnView delay={0}>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary-light/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary dark:border-primary/35 dark:bg-primary/15 dark:text-primary-light">
              Читайте, надихайтесь, творіть
            </p>
          </AnimateOnView>
          <AnimateOnView delay={80}>
            <h1 className="mb-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              <span className="gradient-text">Блог</span>
            </h1>
          </AnimateOnView>
          <AnimateOnView delay={150}>
            <p className="mx-auto max-w-xl text-lg leading-relaxed text-text-muted dark:text-text-muted-dark">
              Статті, поради, огляди та тренди макіяжу від професійного
              візажиста. Все, що потрібно знати про красу.
            </p>
          </AnimateOnView>
          {user?.role === UserRole.writer && (
            <AnimateOnView delay={220}>
              <div className="mt-6">
                <Link to="/post/create">
                  <Button variant="primary">Написати статтю</Button>
                </Link>
              </div>
            </AnimateOnView>
          )}
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl pb-8 pt-6 sm:pt-8">
        <FilterSort
          search={search}
          authorName={authorName}
          authorOptions={authors}
          sort={sort as string}
          onSearchChange={setSearch}
          onAuthorNameChange={handleAuthorNameChange}
          onAuthorSelect={handleAuthorSelect}
          onSortChange={(value) => setSort(value as GetApiPostsSort)}
          onReset={handleReset}
          user={user}
        />

        {isInitialLoad ? (
          <div className="grid auto-rows-fr grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <PostCardSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-dashed border-error/40 bg-error/5 py-16 text-center text-error">
            Помилка завантаження постів. Спробуйте пізніше.
          </div>
        ) : allPosts.length === 0 ? (
          <AnimateOnView delay={0}>
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border/40 py-20 text-center dark:border-border-dark/50">
              <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-primary/50 dark:text-primary-light/50" aria-hidden>
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <p className="text-lg font-medium text-text-muted dark:text-text-muted-dark">
                Пости не знайдено
              </p>
              <p className="text-sm text-text-muted/70 dark:text-text-muted-dark/70">
                Спробуйте змінити або очистити фільтри
              </p>
            </div>
          </AnimateOnView>
        ) : (
          <div className="grid auto-rows-fr grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {allPosts.map((post, idx) => (
              <AnimateOnView key={post.slug} delay={(idx % 3) * 90}>
                <PostCard
                  title={post.title || "Без назви"}
                  excerpt={post.excerpt || "Опис відсутній"}
                  author={post.author?.username || "Автор невідомий"}
                  href={`/post/${post.slug}`}
                  imageUrl={post.imageUrl || defaultPostCardImage}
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
          <div
            className="flex items-center justify-center pt-20"
            ref={lastPostRef}
          >
            <Loader size={28} />
          </div>
        )}

        {allPosts.length > 0 && !hasMore && !isLoading && (
          <AnimateOnView delay={0}>
            <p className="mt-14 text-center text-sm text-text-muted dark:text-text-muted-dark">
              Показано {allPosts.length} із {totalPosts} постів · кінець списку
            </p>
          </AnimateOnView>
        )}
      </div>
    </MainLayout>
  );
};

export default BlogPage;
