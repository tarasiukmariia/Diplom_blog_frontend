import MainLayout from "../../layouts/main/MainLayout";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import PostCard from "../../components/PostCard";
import Breadcrumbs from "../../components/ui/Breadcrumbs";
import Button from "../../components/ui/Button";
import toast from "react-hot-toast";

const mockPost = {
  title: "Як створити сучасний блог на React",
  author: "Автор Блогу",
  date: "2025-09-14",
  imageUrl: "https://picsum.photos/1200/400",
  content: [
    "# Вступ",
    "",
    "Цей пост демонструє, як створити сучасний блог на React з використанням Tailwind CSS та підтримкою тем.",
    "",
    "## Основні кроки",
    "",
    "- Створіть структуру проекту",
    "- Додайте компоненти для постів",
    "- Використовуйте Tailwind для стилізації",
    "- Додайте підтримку темної теми",
    "",
    '> "Програмування — це мистецтво!"',
    "",
    "### Код",
    "",
    "```js",
    "console.log('Hello, blog!');",
    "```",
  ].join("\n"),
};

const PostPage = () => {
  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(window.location.href);
    toast.success("Посилання скопійовано!");
  };

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto p-0 sm:p-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
          <Breadcrumbs
            items={[
              { label: "Головна", href: "/" },
              { label: "Блог", href: "/" },
              { label: mockPost.title },
            ]}
          />
          <Button
            variant="outline"
            className="h-10 px-5 whitespace-nowrap"
            onClick={handleCopy}
          >
            Поширити
          </Button>
        </div>
        <div className="rounded-[8px] overflow-hidden shadow-md mb-8 border border-border dark:border-border-dark bg-surface dark:bg-surface-dark">
          <img
            src={mockPost.imageUrl}
            alt={mockPost.title}
            className="w-full h-80 object-cover object-center bg-surface-dark"
          />
          <div className="p-8">
            <h1 className="text-4xl font-bold text-primary dark:text-primary mb-2">
              {mockPost.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted dark:text-text-muted-dark mb-4">
              <span>Автор: {mockPost.author}</span>
              <span className="opacity-70">|</span>
              <span className="italic">Опубліковано: {mockPost.date}</span>
            </div>
            <div className="prose prose-base max-w-none text-text dark:text-text-light prose-pre:bg-[#181818] prose-pre:text-text-light prose-blockquote:border-l-primary dark:prose-blockquote:border-l-primary prose-blockquote:text-text-muted dark:prose-blockquote:text-text-light prose-headings:font-bold prose-headings:text-primary dark:prose-headings:text-primary prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-h4:text-lg prose-h5:text-base prose-h6:text-sm prose-h1:mb-4 prose-h2:mb-3 prose-h3:mb-2 prose-h4:mb-2 prose-h5:mb-1 prose-h6:mb-1">
              <ReactMarkdown remarkPlugins={[remarkGfm]} skipHtml>
                {mockPost.content}
              </ReactMarkdown>
            </div>
          </div>
        </div>
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-primary mb-6">Також може бути цікаво</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <PostCard
                key={i}
                title={`Схожий пост ${i}`}
                excerpt={`Короткий опис схожого поста ${i}...`}
                author={`Автор ${i}`}
                date={`2025-09-${(i + 10).toString().padStart(2, "0")}`}
                imageUrl={`https://picsum.photos/seed/similar${i}/400/180`}
                href={`#`}
              />
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default PostPage;
