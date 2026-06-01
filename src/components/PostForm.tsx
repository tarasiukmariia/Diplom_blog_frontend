import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import TextField from "./ui/TextField";
import Textarea from "./ui/Textarea";
import FileInput from "./ui/FileInput";
import Button from "./ui/Button";
import AnimateOnView from "./AnimateOnView";
import PostCard from "./PostCard";
import { useGetApiUserMe } from "../api/users/users";
import { useAuthStore } from "../store/auth";
import { usePostApiImagesUpload } from "../api/images/images";
import toast from "react-hot-toast";

const schema = z.object({
  title: z
    .string()
    .min(5, { message: "Заголовок має містити щонайменше 5 символів" }),
  excerpt: z
    .string()
    .min(10, { message: "Короткий опис — мінімум 10 символів" }),
  slug: z
    .string()
    .min(5, { message: "Slug — мінімум 5 символів" })
    .max(50, { message: "Slug — максимум 50 символів" })
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
      message:
        "Slug: лише малі літери, цифри та дефіси. Не починається/закінчується дефісом.",
    }),
  content: z
    .string()
    .min(20, { message: "Контент — мінімум 20 символів" }),
  image: z
    .file("Зображення має бути коректним файлом")
    .refine((file) => file.size > 0, {
      message: "Зображення має бути коректним файлом",
    }),
});

export type PostFormValues = z.infer<typeof schema>;

interface PostFormProps {
  title: string;
  submitText: string;
  defaultValues?: Partial<PostFormValues>;
  onSubmit: (data: PostFormValues) => void;
  isSubmitting?: boolean;
  fieldsToShow?: (keyof PostFormValues)[];
}

const PostForm = ({
  title,
  submitText,
  defaultValues,
  onSubmit,
  isSubmitting,
  fieldsToShow = ["title", "excerpt", "slug", "content", "image"],
}: PostFormProps) => {
  const [isPreview, setIsPreview] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const { mutateAsync: uploadImage } = usePostApiImagesUpload({
    mutation: {
      onSuccess: () => toast.success("Зображення завантажено"),
      onError: () => toast.error("Помилка при завантаженні зображення"),
    },
  });

  const dynamicSchema = z.object(
    fieldsToShow.reduce(
      (acc, field) => {
        acc[field] = schema.shape[field];
        return acc;
      },
      {} as Partial<Record<keyof PostFormValues, z.ZodTypeAny>>
    )
  );

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setValue,
  } = useForm<z.infer<typeof dynamicSchema>>({
    resolver: zodResolver(dynamicSchema),
    defaultValues: defaultValues as z.infer<typeof dynamicSchema>,
  });

  const { guestMode } = useAuthStore();
  const { data: userData } = useGetApiUserMe({
    query: { refetchOnWindowFocus: false, enabled: !guestMode },
  });
  const user = userData?.data;

  const watchedTitle = watch("title");
  const watchedExcerpt = watch("excerpt");
  const watchedImage = watch("image");
  const watchedContent = watch("content");

  const imagePreviewUrl = useMemo(
    () => (watchedImage ? URL.createObjectURL(watchedImage as Blob) : ""),
    [watchedImage]
  );

  useEffect(() => {
    return () => {
      if (imagePreviewUrl) URL.revokeObjectURL(imagePreviewUrl);
    };
  }, [imagePreviewUrl]);

  useEffect(() => {
    if (fieldsToShow.includes("title")) {
      const subscription = watch((value, { name }) => {
        if (name === "title" && value.title) {
          const generatedSlug = String(value.title)
            .toLowerCase()
            .replace(/[^a-z0-9 ]/g, "")
            .replace(/\s+/g, "-")
            .replace(/^-+|-+$/g, "");
          setValue("slug", generatedSlug, { shouldValidate: true });
        }
      });
      return () => subscription.unsubscribe();
    }
  }, [watch, setValue, fieldsToShow]);

  useEffect(() => {
    if (defaultValues && !watchedTitle) {
      Object.entries(defaultValues).forEach(([key, value]) => {
        if (key === "image" && value instanceof File) {
          fileInputRef.current!.files = (() => {
            const dt = new DataTransfer();
            dt.items.add(value);
            return dt.files;
          })();
        }
        if (
          fieldsToShow.includes(key as keyof PostFormValues) &&
          value !== undefined
        ) {
          setValue(key as keyof PostFormValues, value);
        }
      });
    }
  }, [defaultValues, fieldsToShow, setValue, watchedTitle]);

  const handlePaste = async (event: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const items = event.clipboardData.items;
    const textarea = event.target as HTMLTextAreaElement;
    const cursorPos = textarea.selectionStart;
    let content = (watchedContent || "") as string;
    const before = content.slice(0, cursorPos);
    const after = content.slice(cursorPos);

    for (const item of items) {
      if (item.type.startsWith("image/")) {
        event.preventDefault();
        const file = item.getAsFile();
        if (file) {
          const placeholder = `![Завантаження ${file.name}...]()`;
          content = `${before}${placeholder}${after}`;
          setValue("content", content);
          const { data: { imageUrl } } = await uploadImage({ data: { image: file } });
          if (!imageUrl) {
            toast.error("Помилка при завантаженні зображення");
          }
          content = content.replace(placeholder, `![${file.name}](${imageUrl})`);
          setValue("content", content);
        }
      }
    }
  };

  return (
    <section className="relative min-h-[60vh] bg-surface px-4 pb-24 pt-12 dark:bg-surface-dark sm:px-6">
      <div className="page-hero-gradient pointer-events-none absolute inset-0 opacity-80" />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-14 top-10 h-60 w-60 rounded-full bg-primary-light/25 blur-3xl dark:bg-primary/15"
        style={{ animation: "blob 18s ease-in-out infinite" }}
      />
      <div className="relative mx-auto max-w-7xl">
        <AnimateOnView delay={0}>
          <h1 className="mb-8 text-center font-display text-3xl font-semibold tracking-tight text-primary lg:text-left dark:text-primary-light">
            {title}
          </h1>
        </AnimateOnView>
        <div className="grid grid-cols-5 gap-10 rounded-3xl border border-border/25 bg-surface/95 p-6 shadow-xl backdrop-blur-sm dark:border-border-dark/35 dark:bg-surface-dark/90 sm:p-8 lg:gap-12">
          <div className="col-span-5 lg:col-span-3">
            <form
              onSubmit={handleSubmit((data) => onSubmit(data as PostFormValues))}
              className="grid grid-cols-1 gap-6"
            >
              {fieldsToShow.includes("title") && (
                <TextField
                  label="Заголовок"
                  type="text"
                  placeholder="Введіть заголовок поста..."
                  {...register("title")}
                  error={errors.title?.message}
                />
              )}
              {fieldsToShow.includes("excerpt") && (
                <TextField
                  label="Короткий опис"
                  type="text"
                  placeholder="Короткий опис для картки і SEO..."
                  {...register("excerpt")}
                  error={errors.excerpt?.message}
                />
              )}
              {fieldsToShow.includes("slug") && (
                <TextField
                  label="Slug (URL)"
                  type="text"
                  placeholder="auto-generated-from-title"
                  hint="Лише малі латинські літери, цифри та дефіси"
                  {...register("slug")}
                  error={errors.slug?.message}
                />
              )}
              {fieldsToShow.includes("image") && (
                <FileInput
                  label="Обкладинка"
                  name="image"
                  onChange={(file) => file && setValue("image", file)}
                  error={errors.image?.message}
                  ref={fileInputRef}
                />
              )}
              {fieldsToShow.includes("content") && (
                <Textarea
                  label="Контент (Markdown)"
                  rows={14}
                  {...register("content")}
                  error={errors.content?.message}
                  textareaClassName="font-mono text-sm leading-relaxed"
                  onPaste={handlePaste}
                />
              )}

              <div className="flex items-center justify-between gap-3">
                <Button
                  type="button"
                  variant="soft"
                  onClick={() => setIsPreview(!isPreview)}
                  leftIcon={
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  }
                >
                  {isPreview ? "Сховати прев'ю" : "Показати прев'ю"}
                </Button>
              </div>

              {isPreview && (
                <AnimateOnView delay={0} variant="slide-down">
                  <div className="prose prose-base max-w-none rounded-2xl border border-border/35 bg-surface p-5 text-text leading-relaxed dark:border-border-dark/40 dark:bg-surface-dark dark:text-text-light prose-headings:font-display prose-headings:font-semibold prose-headings:text-primary dark:prose-headings:text-primary-light prose-pre:bg-[#181818] prose-pre:text-text-light prose-blockquote:border-l-primary prose-blockquote:text-text-muted dark:prose-blockquote:border-l-primary sm:p-6">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {((watchedContent || "Без контенту") as string).replace(/\n/g, "\n\n")}
                    </ReactMarkdown>
                  </div>
                </AnimateOnView>
              )}

              <Button
                type="submit"
                className="mt-4 w-full py-3.5 shadow-md"
                size="lg"
                disabled={isSubmitting}
                isLoading={isSubmitting}
                rightIcon={
                  !isSubmitting ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="m22 2-7 20-4-9-9-4Z" />
                      <path d="M22 2 11 13" />
                    </svg>
                  ) : undefined
                }
              >
                {isSubmitting ? null : submitText}
              </Button>
            </form>
          </div>

          <div className="col-span-5 lg:col-span-2">
            <div className="sticky top-24">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-text-muted dark:text-text-muted-dark">
                Прев'ю картки
              </p>
              <AnimateOnView delay={120} variant="scale">
                <PostCard
                  excerpt={(watchedExcerpt as string) || "Опис відсутній"}
                  title={(watchedTitle as string) || "Без назви"}
                  author={user?.username || "Ви"}
                  imageUrl={imagePreviewUrl}
                  date={new Date().toLocaleDateString("uk-UA")}
                  href=""
                  isPreview
                />
              </AnimateOnView>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PostForm;
