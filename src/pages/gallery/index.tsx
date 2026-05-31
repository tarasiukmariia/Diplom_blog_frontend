import { useCallback, useState } from "react";
import MainLayout from "../../layouts/main/MainLayout";
import AnimateOnView from "../../components/AnimateOnView";
import Popup from "../../components/ui/Popup";
import Seo from "../../components/Seo";
import {
  useGetApiGallery,
  usePostApiGalleryUpload,
} from "../../api/gallery/gallery";
import toast from "react-hot-toast";
import Loader from "../../components/ui/Loader";
import { useGetApiUserMe } from "../../api/users/users";
import { useAuthStore } from "../../store/auth";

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

  const { guestMode } = useAuthStore();
  const { data, refetch } = useGetApiGallery();
  const images = data?.data || [];

  const { data: userData } = useGetApiUserMe({
    query: { refetchOnWindowFocus: false, enabled: !guestMode },
  });
  const user = userData?.data;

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
        title="Галерея робіт | Візажист Марія"
        description="Галерея робіт візажиста Марії. Приклади макіяжу, натхнення та улюблені образи."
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
              Мої роботи
            </p>
          </AnimateOnView>
          <AnimateOnView delay={80}>
            <h1 className="mb-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
              <span className="gradient-text">Галерея</span>
            </h1>
          </AnimateOnView>
          <AnimateOnView delay={150}>
            <p className="mx-auto max-w-xl text-lg leading-relaxed text-text-muted dark:text-text-muted-dark">
              Приклади моїх робіт, натхнення та улюблені образи. Натисніть на
              фото для перегляду.
            </p>
          </AnimateOnView>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {images.length === 0 && !user ? (
          <AnimateOnView delay={0}>
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-border/40 py-20 text-center dark:border-border-dark/50">
              <p className="text-lg text-text-muted dark:text-text-muted-dark">
                Поки немає фотографій
              </p>
            </div>
          </AnimateOnView>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
            {images.map((image, idx) => (
              <AnimateOnView key={image.id} delay={(idx % 4) * 80} variant="scale">
                <button
                  type="button"
                  className="group relative w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border/25 bg-surface shadow-md transition-all duration-500 ease-out hover:-translate-y-1 hover:border-primary/45 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/55 dark:border-border-dark/35 dark:bg-surface-dark dark:hover:border-primary/50"
                  onClick={() => setPopupIndex(idx)}
                  aria-label={`Переглянути фото ${idx + 1}`}
                  onKeyDown={handleKeyDown}
                  style={{
                    aspectRatio:
                      idx % 5 === 0
                        ? "1/1.2"
                        : idx % 7 === 0
                          ? "1/0.85"
                          : "1/1",
                  }}
                >
                  <img
                    src={image.url}
                    alt={`Галерея фото ${idx + 1}`}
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
              </AnimateOnView>
            ))}
            {user?.role === "admin" && (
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

      <Popup open={popupIndex !== null} onClose={() => setPopupIndex(null)}>
        {popupImg && (
          <div className="relative flex items-center justify-center gap-2" onKeyDown={handleKeyDown}>
            <button
              type="button"
              onClick={handlePrev}
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-all hover:bg-black/70 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
              aria-label="Попереднє фото"
            >
              <ChevronLeftIcon />
            </button>
            <div className="relative max-h-[80vh] max-w-[80vw]">
              <img
                src={popupImg}
                alt="Велике фото з галереї"
                className="max-h-[80vh] max-w-full rounded-2xl shadow-2xl"
              />
              {popupIndex !== null && (
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/20 bg-black/50 px-3 py-1 text-xs text-white backdrop-blur-sm">
                  {popupIndex + 1} / {images.length}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-all hover:bg-black/70 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70"
              aria-label="Наступне фото"
            >
              <ChevronRightIcon />
            </button>
          </div>
        )}
      </Popup>
    </MainLayout>
  );
};

export default GalleryPage;
