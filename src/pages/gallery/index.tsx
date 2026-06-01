import { useCallback, useState } from "react";
import MainLayout from "../../layouts/main/MainLayout";
import AnimateOnView from "../../components/AnimateOnView";
import Popup from "../../components/ui/Popup";
import Seo from "../../components/Seo";
import {
  useGetApiGallery,
  usePostApiGalleryUpload,
  useDeleteApiGalleryId,
} from "../../api/gallery/gallery";
import { useGetApiArtists } from "../../api/artists/artists";
import toast from "react-hot-toast";
import Loader from "../../components/ui/Loader";
import { useGetApiUserMe } from "../../api/users/users";
import { useAuthStore } from "../../store/auth";
import { UserRole } from "../../api/blogAPI.schemas";

const PlusIcon = () => (
  <svg
    width="26"
    height="26"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden
  >
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const ChevronLeftIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="m15 18-6-6 6-6" />
  </svg>
);

const ChevronRightIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="m9 18 6-6-6-6" />
  </svg>
);

const GalleryPage = () => {
  const [popupIndex, setPopupIndex] = useState<number | null>(null);
  const [selectedAuthor, setSelectedAuthor] = useState<string | undefined>(undefined);

  const { guestMode } = useAuthStore();
  const { data, refetch } = useGetApiGallery(
    selectedAuthor ? { author: selectedAuthor } : undefined
  );
  const images = data?.data || [];

  const { data: artistsData } = useGetApiArtists();
  const artists = artistsData?.data || [];

  const { data: userData } = useGetApiUserMe({
    query: { refetchOnWindowFocus: false, enabled: !guestMode },
  });
  const user = userData?.data;
  const canUpload = user?.role === UserRole.writer;

  const { mutate: uploadImage, isPending: isUploading } =
    usePostApiGalleryUpload({
      mutation: {
        onSuccess: () => {
          toast.success("Фото успішно завантажено");
          refetch();
        },
        onError: () => toast.error("Помилка при завантаженні фото"),
      },
    });

  const { mutate: deleteImage } = useDeleteApiGalleryId({
    mutation: {
      onSuccess: () => {
        toast.success("Фото видалено");
        refetch();
      },
      onError: () => toast.error("Помилка при видаленні"),
    },
  });

  const handleUploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadImage({ data: { image: file } });
  };

  const handlePrev = useCallback(() => {
    setPopupIndex((prev) =>
      prev !== null ? (prev - 1 + images.length) % images.length : null
    );
  }, [images.length]);

  const handleNext = useCallback(() => {
    setPopupIndex((prev) =>
      prev !== null ? (prev + 1) % images.length : null
    );
  }, [images.length]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    },
    [handlePrev, handleNext]
  );

  const popupImg = popupIndex !== null ? images[popupIndex]?.url : null;

  return (
    <MainLayout>
      <Seo
        title="Галерея робіт | GlowHub"
        description="Галерея кращих робіт візажистів платформи GlowHub. Приклади макіяжу, натхнення та творчі образи від наших майстрів."
        image={images[0]?.url}
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />
      <section className="relative left-1/2 w-screen max-w-[100vw] -translate-x-1/2 overflow-hidden border-b border-border/20 bg-surface py-14 text-center dark:border-border-dark/25 dark:bg-surface-dark sm:py-20">
        <div className="page-hero-gradient pointer-events-none absolute inset-0 opacity-70" />
        <div aria-hidden className="pointer-events-none absolute -left-14 top-1/3 h-64 w-64 rounded-full bg-primary-light/30 blur-3xl dark:bg-primary/20" style={{ animation: "blob 18s ease-in-out infinite" }} />
        <div aria-hidden className="pointer-events-none absolute -right-10 bottom-0 h-56 w-56 rounded-full bg-primary/18 blur-3xl" style={{ animation: "blob 22s ease-in-out infinite reverse" }} />
        <div className="relative z-[1] mx-auto max-w-3xl px-4 sm:px-6">
          <AnimateOnView delay={0}>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary-light/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary dark:border-primary/35 dark:bg-primary/15 dark:text-primary-light">
              Портфоліо майстрів
            </p>
          </AnimateOnView>
          <AnimateOnView delay={80}>
            <h1 className="mb-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              <span className="gradient-text">Галерея</span>
            </h1>
          </AnimateOnView>
          <AnimateOnView delay={150}>
            <p className="mx-auto max-w-xl text-lg leading-relaxed text-text-muted dark:text-text-muted-dark">
              Кращі роботи візажистів нашої платформи. Натисніть на фото для перегляду або оберіть майстра для фільтрації.
            </p>
          </AnimateOnView>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Artist filter */}
        {artists.length > 0 && (
          <AnimateOnView delay={0}>
            <div className="mb-6 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedAuthor(undefined)}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
                  !selectedAuthor
                    ? "border-primary bg-primary text-white shadow-sm"
                    : "border-border/30 bg-surface text-text-muted hover:border-primary/40 hover:text-primary dark:border-border-dark/40 dark:bg-surface-dark dark:text-text-muted-dark dark:hover:text-primary-light"
                }`}
              >
                Всі майстри
              </button>
              {artists.map((artist) => (
                <button
                  key={artist.id}
                  type="button"
                  onClick={() => setSelectedAuthor(artist.id)}
                  className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all ${
                    selectedAuthor === artist.id
                      ? "border-primary bg-primary text-white shadow-sm"
                      : "border-border/30 bg-surface text-text-muted hover:border-primary/40 hover:text-primary dark:border-border-dark/40 dark:bg-surface-dark dark:text-text-muted-dark dark:hover:text-primary-light"
                  }`}
                >
                  {artist.username}
                </button>
              ))}
            </div>
          </AnimateOnView>
        )}

        {images.length === 0 && !canUpload ? (
          <AnimateOnView delay={0}>
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border/40 py-20 text-center dark:border-border-dark/50">
              <p className="text-lg text-text-muted dark:text-text-muted-dark">
                Поки немає фотографій
              </p>
            </div>
          </AnimateOnView>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
            {images.map((image, idx) => {
              const isOwner =
                image.author && typeof image.author === "object" && image.author.id === user?.id;
              return (
              <AnimateOnView key={image.id} delay={(idx % 4) * 80} variant="scale">
                <div
                  className="group relative w-full overflow-hidden rounded-2xl border border-border/25 bg-surface shadow-md transition-all duration-500 ease-out hover:-translate-y-1 hover:border-primary/45 hover:shadow-xl dark:border-border-dark/35 dark:bg-surface-dark dark:hover:border-primary/50"
                  style={{
                    aspectRatio:
                      idx % 5 === 0
                        ? "1/1.2"
                        : idx % 7 === 0
                          ? "1/0.85"
                          : "1/1",
                  }}
                >
                  <button
                    type="button"
                    className="absolute inset-0 cursor-zoom-in"
                    onClick={() => setPopupIndex(idx)}
                    aria-label={`Переглянути фото ${idx + 1}`}
                    onKeyDown={handleKeyDown}
                  >
                    <img
                      src={image.url}
                      alt={image.caption || `Галерея фото ${idx + 1}`}
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="rounded-full border border-white/25 bg-black/40 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm">
                        Переглянути
                      </span>
                    </div>
                  </button>
                  {isOwner && (
                    <button
                      type="button"
                      onClick={() => image.id && deleteImage({ id: image.id })}
                      className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white opacity-0 transition-all group-hover:opacity-100 hover:bg-red-600/80 focus-visible:opacity-100 focus-visible:outline-none"
                      aria-label="Видалити фото"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14H6L5 6" />
                        <path d="M10 11v6M14 11v6" />
                        <path d="M9 6V4h6v2" />
                      </svg>
                    </button>
                  )}
                  {image.author && typeof image.author === "object" && image.author.username && (
                    <div className="absolute bottom-2 left-2 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                      <span className="rounded-full border border-white/20 bg-black/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
                        {image.author.username}
                      </span>
                    </div>
                  )}
                </div>
              </AnimateOnView>
              );
            })}
            {canUpload && (
              <AnimateOnView delay={(images.length % 4) * 80} variant="scale">
                <label className="group relative flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border/45 text-center text-text-muted transition-all duration-300 ease-out hover:border-primary/70 hover:bg-primary-light/20 hover:text-primary dark:border-border-dark/50 dark:text-text-muted-dark dark:hover:border-primary-light dark:hover:bg-primary/15 dark:hover:text-primary-light" style={{ aspectRatio: "1/1" }}>
                  {isUploading ? (
                    <Loader />
                  ) : (
                    <>
                      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-light/30 text-primary transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 dark:bg-primary/20 dark:text-primary-light">
                        <PlusIcon />
                      </span>
                      <span className="text-sm font-medium">Додати фото</span>
                    </>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={handleUploadImage}
                    aria-label="Завантажити нове фото"
                  />
                </label>
              </AnimateOnView>
            )}
          </div>
        )}
      </div>

      <Popup open={popupIndex !== null} onClose={() => setPopupIndex(null)} wide>
        {popupImg && (
          <div
            className="flex w-full min-w-0 flex-col items-stretch gap-3 pt-2 md:flex-row md:items-center md:justify-center md:gap-2 md:pt-0"
            onKeyDown={handleKeyDown}
          >
            <button
              type="button"
              onClick={handlePrev}
              className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-all hover:scale-105 hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 md:flex"
              aria-label="Попереднє фото"
            >
              <ChevronLeftIcon />
            </button>
            <div className="relative w-full min-w-0 max-w-full flex-1">
              <img
                src={popupImg}
                alt="Велике фото з галереї"
                className="mx-auto max-h-[min(78dvh,85svh)] w-full object-contain rounded-2xl shadow-2xl md:max-h-[80vh]"
              />
              {popupIndex !== null && (
                <div className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-xs text-white backdrop-blur-sm md:block">
                  {popupIndex + 1} / {images.length}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-all hover:scale-105 hover:bg-black/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 md:flex"
              aria-label="Наступне фото"
            >
              <ChevronRightIcon />
            </button>
            {popupIndex !== null && (
              <div className="flex w-full max-w-sm items-center justify-between gap-3 self-center md:hidden">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition active:scale-95"
                  aria-label="Попереднє фото"
                >
                  <ChevronLeftIcon />
                </button>
                <span className="shrink-0 text-sm text-white/90 tabular-nums">
                  {popupIndex + 1} / {images.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition active:scale-95"
                  aria-label="Наступне фото"
                >
                  <ChevronRightIcon />
                </button>
              </div>
            )}
          </div>
        )}
      </Popup>
    </MainLayout>
  );
};

export default GalleryPage;
