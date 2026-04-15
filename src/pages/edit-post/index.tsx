import MainLayout from "../../layouts/main/MainLayout";
import PostForm, { type PostFormValues } from "../../components/PostForm";
import { useGetApiPostsSlug, usePutApiPostsSlug } from "../../api/posts/posts";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { useEffect, useState } from "react";
import urlToFile from "../../utils/urlToFile";
import { compareFiles } from "../../utils/compareFiles";
import withAuth from "../../hocs/withAuth";

const EditPost = () => {
  const navigate = useNavigate();
  const { slug } = useParams();

  const [defaultValues, setDefaultValues] = useState<Partial<PostFormValues>>(
    {}
  );

  const { mutate: updatePost, isPending: isUpdating } = usePutApiPostsSlug({
    mutation: {
      onSuccess: () => {
        navigate(`/post/${slug}`);
        toast.success("Пост успішно оновлено");
      },
      onError: () => {
        toast.error("Помилка при оновленні поста");
      },
    },
  });

  const { data: postData } = useGetApiPostsSlug(slug || "", {
    query: { enabled: !!slug, refetchOnWindowFocus: false },
  });
  const post = postData?.data;

  const onSubmit = async (data: PostFormValues) => {
    if (!slug) return;

    const requestBody: Partial<PostFormValues> = {
      content: data.content,
      excerpt: data.excerpt,
      title: data.title,
    };

    if (defaultValues.image && data.image) {
      const areFilesEqual = await compareFiles(defaultValues.image, data.image);
      if (!areFilesEqual) {
        requestBody.image = data.image;
      }
    }

    updatePost({
      slug: slug,
      data: requestBody,
    });
  };

  useEffect(() => {
    const prepareDefaultValues = async () => {
      const defaultValues: Partial<PostFormValues> = {
        title: post?.title || "",
        excerpt: post?.excerpt || "",
        content: post?.content || "",
      };

      if (post?.imageUrl) {
        try {
          const file = await urlToFile(post.imageUrl);
          defaultValues.image = file;
        } catch (error) {
          console.error("Failed to convert imageUrl to File", error);
        }
      }

      return defaultValues;
    };

    const fetchDefaultValues = async () => {
      const values = await prepareDefaultValues();
      setDefaultValues(values);
    };

    if (post) {
      fetchDefaultValues();
    }
  }, [post, setDefaultValues]);

  return (
    <MainLayout>
      <PostForm
        title="Редагувати пост"
        submitText="Оновити"
        defaultValues={defaultValues}
        onSubmit={onSubmit}
        isSubmitting={isUpdating}
        fieldsToShow={["title", "excerpt", "content", "image"]}
      />
    </MainLayout>
  );
};

const AuthenticatedEditPost = withAuth(EditPost, ["admin", "writer"]);

export default AuthenticatedEditPost;
