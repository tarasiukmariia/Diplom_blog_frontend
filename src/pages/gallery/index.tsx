import { useState } from "react";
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

const GalleryPage = () => {
  const [popupImg, setPopupImg] = useState<string | null>(null);

  const { guestMode } = useAuthStore();

  const { data, refetch } = useGetApiGallery();
  const images = data?.data || [];

  const { data: userData } = useGetApiUserMe({
    query: {
      refetchOnWindowFocus: false,
      enabled: !guestMode,
    },
  });
  const user = userData?.data;

  const { mutate: uploadImage, isPending: isUploading } =
    usePostApiGalleryUpload({
      mutation: {
        onSuccess: () => {
          toast.success("Фото успішно завантажено");
          refetch();
        },
        onError: () => {
          toast.error("Помилка при завантаженні фото");
        },
      },
    });

  const handleUploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      uploadImage({ data: { image: file } });
    }
  };

  return (
    <MainLayout>
      <Seo
        title="Галерея робіт | Візажист Марія"
        description="Галерея робіт візажиста Марії. Приклади макіяжу, натхнення та улюблені образи."
        image={images[0]?.url}
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />
      <section className="relative bg-surface dark:bg-surface-dark min-h-[60vh] py-20 px-4">
        <AnimateOnView delay={0}>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-primary mb-10 text-center drop-shadow-lg">
            Галерея робіт
          </h1>
        </AnimateOnView>
        <AnimateOnView delay={100}>
          <p className="text-lg sm:text-xl text-text-muted dark:text-text-muted-dark text-center max-w-2xl mx-auto mb-12">
            Тут ви знайдете приклади моїх робіт, натхнення та улюблені образи.
            Натисніть на фото для збільшення.
          </p>
        </AnimateOnView>
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {images.map((image, idx) => (
              <AnimateOnView key={image.id} delay={(idx % 4) * 100}>
                <div
                  className="relative group overflow-hidden rounded-2xl shadow-lg bg-surface dark:bg-surface-dark border border-border dark:border-border-dark cursor-pointer transition-transform duration-300 hover:-translate-y-1"
                  onClick={() => setPopupImg(image.url || null)}
                  tabIndex={0}
                  role="button"
                  aria-label="Відкрити фото"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ")
                      setPopupImg(image.url || null);
                  }}
                >
                  <img
                    src={image.url}
                    alt={`Галерея фото ${idx + 1}`}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <span className="text-text-light text-lg font-semibold">
                      Переглянути
                    </span>
                  </div>
                </div>
              </AnimateOnView>
            ))}
            {user && user.role === "admin" && (
              <AnimateOnView delay={(images.length % 4) * 100}>
                <div className="flex items-center justify-center border-4 border-dashed border-border dark:border-border-dark rounded-2xl h-64 text-text-muted dark:text-text-muted-dark cursor-pointer hover:border-primary hover:text-primary transition-colors duration-300">
                  {isUploading ? (
                    <Loader />
                  ) : (
                    <>
                      <span className="text-primary text-4xl font-bold">+</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        onChange={handleUploadImage}
                        aria-label="Завантажити нове фото"
                      />
                    </>
                  )}
                </div>
              </AnimateOnView>
            )}
          </div>
        </div>
        <Popup open={!!popupImg} onClose={() => setPopupImg(null)}>
          {popupImg && (
            <img
              src={popupImg}
              alt="Велике фото з галереї"
              className="max-h-[80vh] max-w-full rounded-2xl shadow-2xl"
              style={{ background: "#222" }}
            />
          )}
        </Popup>
      </section>
    </MainLayout>
  );
};

export default GalleryPage;
