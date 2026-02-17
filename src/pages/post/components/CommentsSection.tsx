import React from "react";
import Textarea from "../../../components/ui/Textarea";
import Button from "../../../components/ui/Button";

interface Comment {
  id: number;
  author: string;
  date: string;
  text: string;
}

const mockComments: Comment[] = [
  {
    id: 1,
    author: "Марія",
    date: "2025-09-14",
    text: "Дуже корисний пост! Дякую за поради!",
  },
  {
    id: 2,
    author: "Іван",
    date: "2025-09-14",
    text: "Чекаю більше туторіалів по темній темі!",
  },
];

const CommentsSection: React.FC = () => (
  <section className="mt-16">
    <h3 className="text-xl font-bold text-primary mb-4">Коментарі</h3>
    <div className="space-y-6">
      {mockComments.map((c) => (
        <div
          key={c.id}
          className="bg-surface dark:bg-surface-dark border border-border dark:border-border-dark rounded-lg p-4"
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-text dark:text-text-light">
              {c.author}
            </span>
            <span className="text-xs text-text-muted dark:text-text-muted-dark italic">
              {c.date}
            </span>
          </div>
          <div className="text-text dark:text-text-light">{c.text}</div>
        </div>
      ))}
    </div>
    <form className="mt-8 flex flex-col gap-3">
      <Textarea
        minLength={0}
        className=""
        textareaClassName="min-h-[80px] resize-none rounded-lg border border-border dark:border-border-dark bg-surface dark:bg-surface-dark p-3 text-text dark:text-text-light focus:outline-none focus:border-primary"
        placeholder="Залиште свій коментар..."
      />
      <Button className="self-end">Надіслати</Button>
    </form>
  </section>
);

export default CommentsSection;
