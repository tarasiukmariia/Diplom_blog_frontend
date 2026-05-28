import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import TextField from "./ui/TextField";
import Textarea from "./ui/Textarea";
import FileInput from "./ui/FileInput";
import Button from "./ui/Button";
import Loader from "./ui/Loader";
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
    .min(10, { message: "Короткий опис має містити щонайменше 10 символів" }),
  slug: z
    .string()
    .min(5, { message: "Slug має містити щонайменше 5 символів" })
    .max(50, { message: "Slug має містити не більше 50 символів" })
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
      message:
        "Slug має містити лише малі латинські літери, цифри та дефіси, і не може починатися або закінчуватися дефісом",
    }),
  content: z
    .string()
    .min(20, { message: "Контент має містити щонайменше 20 символів" }),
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
      onSuccess: () => {
        toast.success("Зображення успішно завантажено");
      },
      onError: () => {
        toast.error("Помилка при завантаженні зображення");
      },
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
    query: {
      refetchOnWindowFocus: false,
      enabled: !guestMode,
    },
  });
  const user = userData?.data;

  const watchedValues = watch();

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
    if (defaultValues && !watchedValues.title) {
      // Only set default values for fields that are included in fieldsToShow
      // and are not already set in the form (to avoid overwriting user input)
      Object.entries(defaultValues).forEach(([key, value]) => {
        // Special handling for file input
        if (key === "image" && value instanceof File) {
          fileInputRef.current!.files = (() => {
            const dataTransfer = new DataTransfer();
            dataTransfer.items.add(value);
            return dataTransfer.files;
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
  }, [defaultValues, fieldsToShow, setValue, watch, watchedValues.title]);

  const handlePaste = async (
    event: React.ClipboardEvent<HTMLTextAreaElement>
  ) => {
    const items = event.clipboardData.items;

    const textarea = event.target as HTMLTextAreaElement;
    const cursorPosition = textarea.selectionStart;

    let content = (watch("content") || "") as string;
    const beforeCursor = content.slice(0, cursorPosition);
    const afterCursor = content.slice(cursorPosition);

    for (const item of items) {
      if (item.type.startsWith("image/")) {
        event.preventDefault();

        const file = item.getAsFile();
        if (file) {
          const placeholder = `![Завантаження ${file.name}...]()`;
          content = `${beforeCursor}${placeholder}${afterCursor}`;
          setValue("content", content);

          const {
            data: { imageUrl },
          } = await uploadImage({ data: { image: file } });
          if (!imageUrl) {
            toast.error("Помилка при завантаженні зображення");
          }

          content = content.replace(
            placeholder,
            `![${file.name}](${imageUrl})`
          );
          setValue("content", content);
        }
      }
    }
  };

  const handleFormSubmit = (data: z.infer<typeof dynamicSchema>) => {
    onSubmit(data as PostFormValues);
  };

  return (
    <section className="relative bg-surface dark:bg-surface-dark min-h-[60vh] pt-10 pb-20 px-4">
      <div className="absolute inset-0 bg-gradient-to-b from-primary-light/30 to-transparent pointer-events-none" />
      <div className="bg-surface p-1 rounded-lg shadow-lg dark:bg-surface-dark max-w-7xl grid grid-cols-5 gap-8 mx-auto">
        <div className="col-span-5 lg:col-span-3">
          <h1 className="text-3xl font-bold text-primary dark:text-primary mb-6 text-center lg:text-left">
            {title}
          </h1>
          <form
            onSubmit={handleSubmit(handleFormSubmit)}
            className="grid grid-cols-1 gap-6"
          >
            {fieldsToShow.includes("title") && (
              <TextField
                label="Заголовок"
                type="text"
                {...register("title")}
                error={errors.title?.message}
                className="border border-border-input rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none dark:bg-surface-dark dark:border-border-dark"
              />
            )}
            {fieldsToShow.includes("excerpt") && (
              <TextField
                label="Короткий опис"
                type="text"
                {...register("excerpt")}
                error={errors.excerpt?.message}
                className="border border-border-input rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none dark:bg-surface-dark dark:border-border-dark"
              />
            )}
            {fieldsToShow.includes("slug") && (
              <TextField
                label="Slug"
                type="text"
                {...register("slug")}
                error={errors.slug?.message}
                className="border border-border-input rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none dark:bg-surface-dark dark:border-border-dark"
              />
            )}
            {fieldsToShow.includes("image") && (
              <FileInput
                label="Зображення"
                name="image"
                onChange={(file) => file && setValue("image", file)}
                error={errors.image?.message}
                ref={fileInputRef}
                className="border border-border-input rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none dark:bg-surface-dark dark:border-border-dark"
              />
            )}
            {fieldsToShow.includes("content") && (
              <Textarea
                label="Контент"
                rows={12}
                {...register("content")}
                error={errors.content?.message}
                className="border border-border-input rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none dark:bg-surface-dark dark:border-border-dark"
                onPaste={handlePaste}
              />
            )}
            <div className="flex justify-end gap-4">
              <Button
                type="button"
                onClick={() => setIsPreview(!isPreview)}
                className="bg-secondary text-white rounded-lg py-2 px-4 hover:bg-secondary-dark focus:ring-2 focus:ring-secondary focus:outline-none dark:bg-secondary-dark"
              >
                {isPreview
                  ? "Заховати прев'ю контенту"
                  : "Показати прев'ю контенту"}
              </Button>
            </div>
            {isPreview && (
              <div className="border border-border rounded-lg p-4 bg-surface dark:bg-surface-dark prose prose-base max-w-none text-text dark:text-text-light prose-pre:bg-[#181818] prose-pre:text-text-light prose-blockquote:border-l-primary dark:prose-blockquote:border-l-primary prose-blockquote:text-text-muted dark:prose-blockquote:text-text-light prose-headings:font-bold prose-headings:text-primary dark:prose-headings:text-primary">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {(watchedValues.content || "Без контенту")
                    .toString()
                    .replace(/\n/g, "\n\n")}
                </ReactMarkdown>
              </div>
            )}
            <Button
              type="submit"
              className="w-full mt-4 bg-primary text-white rounded-lg py-3 hover:bg-primary-dark focus:ring-2 focus:ring-primary focus:outline-none dark:bg-primary-dark"
              disabled={isSubmitting}
            >
              {isSubmitting ? <Loader color="#f3f4f6" /> : submitText}
            </Button>
          </form>
        </div>
        <div className="w-auto col-span-5 lg:col-span-2">
          <AnimateOnView delay={100}>
            <PostCard
              excerpt={(watchedValues.excerpt || "Опис відсутній").toString()}
              title={(watchedValues.title || "Без назви").toString()}
              author={user?.username || "Ви"}
              imageUrl={
                watchedValues.image
                  ? URL.createObjectURL(watchedValues.image as Blob)
                  : ""
              }
              date="Ні"
              href={""}
            />
          </AnimateOnView>
        </div>
      </div>
    </section>
  );
};

export default PostForm;
