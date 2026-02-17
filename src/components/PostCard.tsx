import React from 'react';
import { Link } from 'react-router-dom';
import Button from './ui/Button';
import toast from 'react-hot-toast';

interface PostCardProps {
  title: string;
  excerpt: string;
  author?: string;
  href?: string;
  className?: string;
  imageUrl?: string;
  date?: string;
}

const PostCard: React.FC<PostCardProps> = ({ title, excerpt, author, href, className = '', imageUrl, date }) => {
  const Wrapper: React.ElementType = href ? Link : 'div';
  const wrapperProps = href ? { to: href } : {};
  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    if (href) {
      navigator.clipboard.writeText(window.location.origin + href);
      toast.success('Посилання скопійовано!');
    }
  };
  return (
    <Wrapper
      {...wrapperProps}
      className={`block p-6 pb-4 bg-surface shadow-sm border border-transparent rounded-[8px] transition-[box-shadow,border-color] duration-300 hover:shadow-md hover:border-primary dark:bg-surface-dark dark:shadow-[0_1px_6px_0_rgba(164,143,122,0.10)] dark:hover:shadow-[0_2px_12px_0_rgba(164,143,122,0.15)] dark:hover:border-primary ${className}`}
    >
      {imageUrl && (
        <div className="-m-6 mb-4">
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-48 object-cover rounded-t-[8px] block"
          />
        </div>
      )}
      <h3 className="text-2xl font-bold text-primary mb-2 dark:text-primary">{title}</h3>
      {author && <div className="mb-2 text-sm text-text-muted dark:text-text-muted-dark">Автор: {author}</div>}
      <p className="text-text-muted dark:text-text-muted-dark mb-4">{excerpt}</p>
      <div className="flex gap-3 mt-2">
        <Button>Читати</Button>
        <Button variant="outline" onClick={handleCopy}>Поширити</Button>
      </div>
      {date && <div className="mt-3 text-xs text-text-muted dark:text-text-muted-dark italic">Опубліковано: {date}</div>}
    </Wrapper>
  );
};

export default PostCard;
