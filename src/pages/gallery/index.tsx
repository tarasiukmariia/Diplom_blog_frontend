import { useState } from "react";
import MainLayout from "../../layouts/main/MainLayout";
import AnimateOnView from "../../components/AnimateOnView";
import Popup from "../../components/Popup";
import Seo from "../../components/Seo";

const images = [
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1464983953574-0892a716854b?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1510414696678-2415ad8474aa?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=600&q=80",
];

const GalleryPage = () => {
  const [popupImg, setPopupImg] = useState<string | null>(null);

  return (
    <MainLayout>
      <Seo
        title="Галерея робіт | Візажист Марія"
        description="Галерея робіт візажиста Марії. Приклади макіяжу, натхнення та улюблені образи."
        image={images[0]}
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
            Тут ви знайдете приклади моїх робіт, натхнення та улюблені образи. Натисніть на фото для збільшення.
          </p>
        </AnimateOnView>
        <div className="max-w-6xl mx-auto">
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {images.map((src, idx) => (
              <AnimateOnView key={src} delay={(idx % 4) * 100}>
                <div
                  className="relative group overflow-hidden rounded-2xl shadow-lg bg-surface dark:bg-surface-dark border border-border dark:border-border-dark cursor-pointer transition-transform duration-300 hover:-translate-y-1"
                  onClick={() => setPopupImg(src)}
                  tabIndex={0}
                  role="button"
                  aria-label="Відкрити фото"
                  onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') setPopupImg(src); }}
                >
                  <img
                    src={src}
                    alt={`Галерея фото ${idx + 1}`}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <span className="text-text-light text-lg font-semibold">Переглянути</span>
                  </div>
                </div>
              </AnimateOnView>
            ))}
          </div>
        </div>
        <Popup open={!!popupImg} onClose={() => setPopupImg(null)}>
          {popupImg && (
            <img
              src={popupImg}
              alt="Велике фото з галереї"
              className="max-h-[80vh] max-w-full rounded-2xl shadow-2xl"
              style={{ background: '#222' }}
            />
          )}
        </Popup>
      </section>
    </MainLayout>
  );
};

export default GalleryPage;
