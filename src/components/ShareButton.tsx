import React from "react";
import Button from "./ui/Button";
import toast from "react-hot-toast";

type ShareButtonProps = {
  href?: string;
};

export const ShareButton = ({ href }: ShareButtonProps) => {
  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    if (href) {
      navigator.clipboard.writeText(href);
      toast.success("Посилання скопійовано!");
    }
  };

  return (
    <Button variant="outline" onClick={handleCopy}>
      Поширити
    </Button>
  );
};
