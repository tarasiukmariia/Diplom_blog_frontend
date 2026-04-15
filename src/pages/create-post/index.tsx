import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { usePostApiPosts } from "../../api/posts/posts";
import PostForm from "../../components/PostForm";
import type { PostFormValues } from "../../components/PostForm";
import MainLayout from "../../layouts/main/MainLayout";
import Seo from "../../components/Seo";
import withAuth from "../../hocs/withAuth";

const CreatePost = () => {
  const navigate = useNavigate();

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

  const onSubmit = (data: PostFormValues) => {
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

  return (
    <MainLayout>
      <Seo
        title="Створити пост | Блог візажиста Марії"
        description="Створіть або відредагуйте пост, щоб поділитися своїми думками, ідеями та натхненням."
        image="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=400&q=80"
        url={typeof window !== "undefined" ? window.location.href : undefined}
      />
      <PostForm
        title="Створити новий пост"
        submitText="Опублікувати"
        onSubmit={onSubmit}
        isSubmitting={isCreating}
      />
    </MainLayout>
  );
};

const AuthenticatedCreatePost = withAuth(CreatePost, ["admin", "writer"]);

export default AuthenticatedCreatePost;
