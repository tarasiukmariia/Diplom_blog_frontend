import MainLayout from "../../layouts/main/MainLayout";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import CommentsSection from "./components/CommentsSection";
import { ShareButton } from "../../components/ShareButton";
import Breadcrumbs from "../../components/ui/Breadcrumbs";
import AnimateOnView from "../../components/AnimateOnView";
import { useEffect, useState } from "react";
import Seo from "../../components/Seo";
import {
  useDeleteApiPostsSlug,
  useGetApiPostsSlug,
} from "../../api/posts/posts";
import { useNavigate, useParams } from "react-router-dom";
import Loader from "../../components/ui/Loader";
import { RelatedPostsSection } from "./components/RelatedPostsSection";
import { useAuthStore } from "../../store/auth";
import { useGetApiUserMe } from "../../api/users/users";
import Button from "../../components/ui/Button";
import toast from "react-hot-toast";
import ComplaintForm from "./components/ComplaintForm";
import Popup from "../../components/ui/Popup";
import { usePostApiComplaints } from "../../api/complaints/complaints";
import type { PostApiComplaintsBodyType } from "../../api/blogAPI.schemas";

const PostPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();

  const {
    data: postData,
    isLoading,
    refetch: refetchPost,
  } = useGetApiPostsSlug(slug || "", {
    query: { enabled: !!slug },
  });
  const post = postData?.data;

  const { guestMode } = useAuthStore();
  const { data: userData } = useGetApiUserMe({
    query: {
      refetchOnWindowFocus: false,
      enabled: !guestMode,
    },
  });
  const user = userData?.data;

  const userCanModifyPost =
    user && (user.role === "admin" || user.id === post?.author?.id);

  const complaintsEnabled = !!user && !!post;

  const { mutate: deletePost, isPending: isDeleting } = useDeleteApiPostsSlug({
    mutation: {
      onSuccess: () => {
        navigate("/blog");
        toast.success("Пост успішно видалено");
      },
      onError: () => {
        toast.error("Помилка при видаленні поста");
      },
    },
  });

  const handleDeletePost = () => {
    if (post?.slug) {
      deletePost({ slug: post.slug });
    }
  };

  const { mutate: submitComplaint, isPending: isSubmittingComplaint } =
    usePostApiComplaints({
      mutation: {
        onSuccess: () => {
          toast.success("Скаргу успішно надіслано");
          setComplaintPopupOpen(false);
        },
        onError: () => {
          toast.error("Помилка при надсиланні скарги");
        },
      },
    });

  const [complaintPopupOpen, setComplaintPopupOpen] = useState(false);

  const handleComplaintSubmit = (data: {
    type: PostApiComplaintsBodyType;
    description?: string;
  }) => {
    if (!post?.id) {
      toast.error("Помилка: неможливо подати скаргу на цей пост.");
      return;
    }
    submitComplaint({
      data: {
        post: post.id,
        ...data,
      },
    });
  };

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <MainLayout>
      <Seo
        title={post?.title || "Без назви"}
        description={
          post?.content
            ? post.content
                .split("\n")
                .find(
                  (line) =>
                    line && !line.startsWith("#") && !line.startsWith(">")
                )
                ?.slice(0, 150) || post.title
            : "Опис відсутній"
        }
        image={post?.imageUrl}
        url={typeof window !== "undefined" ? window.location.href : undefined}
        type="article"
      />
      <div className="max-w-5xl mx-auto p-0 sm:p-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between lg:mb-2 gap-4 mb-0 flex-wrap">
          <Breadcrumbs
            items={[
              { label: "Головна", href: "/" },
              { label: "Блог", href: "/blog" },
              { label: post?.title || "Без назви" },
            ]}
          />
          <div className="flex items-center gap-2 lg:flex-row flex-wrap">
            {userCanModifyPost && (
              <Button variant="outline" onClick={handleDeletePost}>
                {isDeleting ? (
                  <Loader size={24} color="#f3f4f6" />
                ) : (
                  "Видалити пост"
                )}
              </Button>
            )}
            {userCanModifyPost && post?.slug && (
              <Button
                variant="outline"
                onClick={() => navigate(`/post/edit/${post.slug}`)}
              >
                Редагувати пост
              </Button>
            )}
            {complaintsEnabled && (
              <Button
                variant="outline"
                onClick={() => setComplaintPopupOpen(true)}
              >
                Поскаржитися на пост
              </Button>
            )}
            <ShareButton href={window.location.href} />
          </div>
        </div>
        {isLoading ? (
          <Loader size={48} />
        ) : post ? (
          <>
            <AnimateOnView delay={0}>
              <div className="rounded-[8px] overflow-hidden shadow-md mb-8 border border-border dark:border-border-dark bg-surface dark:bg-surface-dark">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-80 object-cover object-center bg-surface-dark"
                />
                <div className="p-8">
                  <h1 className="text-4xl font-bold text-primary dark:text-primary mb-2">
                    {post.title}
                  </h1>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted dark:text-text-muted-dark mb-4">
                    <span>Автор: {post.author?.username}</span>
                    <span className="opacity-70">|</span>
                    <span className="italic">
                      Опубліковано:{" "}
                      {post.date
                        ? new Date(post.date).toLocaleDateString()
                        : "Невідомо"}
                    </span>
                  </div>
                  <div className="prose prose-base max-w-none text-text dark:text-text-light prose-pre:bg-[#181818] prose-pre:text-text-light prose-blockquote:border-l-primary dark:prose-blockquote:border-l-primary prose-blockquote:text-text-muted dark:prose-blockquote:text-text-light prose-headings:font-bold prose-headings:text-primary dark:prose-headings:text-primary prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-h4:text-lg prose-h5:text-base prose-h6:text-sm prose-h1:mb-4 prose-h2:mb-3 prose-h3:mb-2 prose-h4:mb-2 prose-h5:mb-1 prose-h6:mb-1">
                    <ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml>
                      {(post.content || "Без контенту").replace(/\n/g, "\n\n")}
                    </ReactMarkdown>
                  </div>
                </div>
              </div>
            </AnimateOnView>
            <CommentsSection
              comments={post.comments || []}
              postId={post.id || ""}
              user={user}
              refetchPost={refetchPost}
            />
            <RelatedPostsSection postId={post.id || ""} />
          </>
        ) : (
          <div className="rounded-[8px] overflow-hidden shadow-md mb-8 border border-border dark:border-border-dark bg-surface dark:bg-surface-dark">
            <div className="p-8">
              <h1 className="text-4xl font-bold text-primary dark:text-primary mb-2">
                Пост не знайдено
              </h1>
              <p className="text-text dark:text-text-light">
                Вибачте, але пост, який ви шукаєте, не існує або був видалений.
              </p>
            </div>
          </div>
        )}
        <Popup
          open={complaintPopupOpen}
          onClose={() => setComplaintPopupOpen(false)}
        >
          <ComplaintForm
            onSubmit={handleComplaintSubmit}
            onCancel={() => setComplaintPopupOpen(false)}
            isLoading={isSubmittingComplaint}
          />
        </Popup>
      </div>
    </MainLayout>
  );
};

export default PostPage;
