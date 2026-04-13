import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import MainLayout from "../../layouts/main/MainLayout";
import TextField from "../../components/ui/TextField";
import Textarea from "../../components/ui/Textarea";
import Button from "../../components/ui/Button";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Seo from "../../components/Seo";
import FileInput from "../../components/ui/FileInput";
import { useGetApiUserMe } from "../../api/users/users";
import { useAuthStore } from "../../store/auth";
import axios from "axios";
import PostCard from "../../components/PostCard";
import AnimateOnView from "../../components/AnimateOnView";
import { usePostApiPosts } from "../../api/posts/posts";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Loader from "../../components/ui/Loader";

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

type CreatePostFormValues = z.infer<typeof schema>;

const CreatePost = () => {
  const navigate = useNavigate();

  const [isPreview, setIsPreview] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setValue,
  } = useForm<CreatePostFormValues>({
    resolver: zodResolver(schema),
  });

  const { guestMode } = useAuthStore();

  const { data: userData } = useGetApiUserMe({
    query: {
      retry: (failureCount, error) => {
        if (failureCount > 1) return false;
        if (axios.isAxiosError(error) && error.response?.status === 500) {
          return true;
        }
        return false;
      },
      refetchOnWindowFocus: false,
      enabled: !guestMode,
    },
  });
  const user = userData?.data;

  const { mutate: createPost, isPending: isCreating } = usePostApiPosts({
    mutation: {
      onSuccess: () => {
        navigate("/blog");
        toast.success("Пост успішно створено");
      },
      onError: () => {
        toast.error("Помилка при створенні поста");
      },
    },
  });

  const onSubmit = (data: CreatePostFormValues) => {
    createPost({
      data: {
        content: data.content,
        excerpt: data.excerpt,
        title: data.title,
        slug: data.slug,
        image: data.image,
      },
    });
  };

  const handleImageChange = (file: File | null) => {
    if (file) {
      setValue("image", file);
    }
  };

  useEffect(() => {
    const subscription = watch((value, { name }) => {
      if (name === "title" && value.title) {
        const generatedSlug = value.title
          .toLowerCase()
          .replace(/[^a-z0-9 ]/g, "")
          .replace(/\s+/g, "-")
          .replace(/^-+|-+$/g, "");
        setValue("slug", generatedSlug, { shouldValidate: true });
      }
    });
    return () => subscription.unsubscribe();
  }, [watch, setValue]);

  return (
    <MainLayout>
      <Seo
        title="Створити пост | Блог візажиста Марії"
        description="Створіть новий пост, щоб поділитися своїми думками, ідеями та натхненням."
        image="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80"
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />
      <section className="relative bg-surface dark:bg-surface-dark min-h-[60vh]  pt-10 pb-20 px-4">
        <div className="absolute inset-0 bg-gradient-to-b from-primary-light/30 to-transparent pointer-events-none" />
        <div className="bg-surface p-8 rounded-lg shadow-lg dark:bg-surface-dark max-w-7xl grid grid-cols-5 gap-8 mx-auto">
          <div className="col-span-5 lg:col-span-3">
            <h1 className="text-3xl font-bold text-primary dark:text-primary mb-6 text-center lg:text-left">
              Створити новий пост
            </h1>
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="grid grid-cols-1 md:grid-cols-2 gap-6"
            >
              <TextField
                label="Заголовок"
                type="text"
                {...register("title")}
                error={errors.title?.message}
                className="col-span-1 md:col-span-2 border border-border-input rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none dark:bg-surface-dark dark:border-border-dark"
              />
              <TextField
                label="Короткий опис"
                type="text"
                {...register("excerpt")}
                error={errors.excerpt?.message}
                className="border border-border-input rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none dark:bg-surface-dark dark:border-border-dark"
              />
              <TextField
                label="Slug"
                type="text"
                {...register("slug")}
                error={errors.slug?.message}
                className="border border-border-input rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none dark:bg-surface-dark dark:border-border-dark"
              />
              <FileInput
                label="Зображення"
                name="image"
                onChange={handleImageChange}
                error={errors.image?.message}
                className="border border-border-input rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none dark:bg-surface-dark dark:border-border-dark"
              />
              <Textarea
                label="Контент"
                rows={12}
                {...register("content")}
                error={errors.content?.message}
                className="col-span-1 md:col-span-2 border border-border-input rounded-lg p-3 focus:ring-2 focus:ring-primary focus:outline-none dark:bg-surface-dark dark:border-border-dark"
              />
              <div className="col-span-1 md:col-span-2 flex justify-end gap-4">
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
                <div className="col-span-1 md:col-span-2 border border-border rounded-lg p-4 bg-surface dark:bg-surface-dark prose prose-base max-w-none text-text dark:text-text-light prose-pre:bg-[#181818] prose-pre:text-text-light prose-blockquote:border-l-primary dark:prose-blockquote:border-l-primary prose-blockquote:text-text-muted dark:prose-blockquote:text-text-light prose-headings:font-bold prose-headings:text-primary dark:prose-headings:text-primary">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {(watch("content") || "Без контенту").replace(
                      /\n/g,
                      "\n\n"
                    )}
                  </ReactMarkdown>
                </div>
              )}
              <Button
                type="submit"
                className="col-span-1 md:col-span-2 w-full mt-4 bg-primary text-white rounded-lg py-3 hover:bg-primary-dark focus:ring-2 focus:ring-primary focus:outline-none dark:bg-primary-dark"
                disabled={isCreating}
              >
                {isCreating ? <Loader color="#f3f4f6" /> : "Опублікувати"}
              </Button>
            </form>
          </div>
          <div className="w-auto col-span-5 lg:col-span-2">
            <AnimateOnView delay={100}>
              <PostCard
                excerpt={watch("excerpt") || "Опис відсутній"}
                title={watch("title") || "Без назви"}
                author={user?.username || "Ви"}
                imageUrl={
                  watch("image") ? URL.createObjectURL(watch("image")) : ""
                }
                date="Ні"
                href={""}
              />
            </AnimateOnView>
          </div>
        </div>
      </section>
    </MainLayout>
  );
};

export default CreatePost;
