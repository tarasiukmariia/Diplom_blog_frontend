import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import axios from "axios";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { clearAiChat, getAiChat, sendAiChatMessage } from "../../api/chat/chat";
import type { AiChatMessage } from "../../api/chat/chat";
import { UserRole } from "../../api/blogAPI.schemas";
import { useGetApiUserMe } from "../../api/users/users";
import { useAuthStore } from "../../store/auth";
import Button from "../ui/Button";
import Textarea from "../ui/Textarea";

const CHAT_QUERY_KEY = ["ai-chat"];
const MAX_MESSAGE_LENGTH = 2000;

const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return error.response?.data?.message || "Не вдалося отримати відповідь";
  }

  return "Не вдалося отримати відповідь";
};

const formatMessageTime = (date?: string) => {
  if (!date) return "";

  return new Date(date).toLocaleTimeString("uk-UA", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

const MessageBubble = ({ message }: { message: AiChatMessage }) => {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
          isUser
            ? "rounded-br-md bg-primary text-text-light"
            : "rounded-bl-md border border-border/25 bg-surface-elevated text-text dark:border-border-dark/35 dark:bg-surface-elevated-dark dark:text-text-light"
        }`}
      >
        <p className="whitespace-pre-wrap">{message.content}</p>
        {message.createdAt && (
          <span
            className={`mt-1 block text-[10px] ${
              isUser ? "text-text-light/75" : "text-text-muted dark:text-text-muted-dark"
            }`}
          >
            {formatMessageTime(message.createdAt)}
          </span>
        )}
      </div>
    </div>
  );
};

const EmptyState = () => (
  <div className="rounded-2xl border border-dashed border-border/35 bg-secondary/30 p-4 text-sm text-text-muted dark:border-border-dark/45 dark:bg-primary/5 dark:text-text-muted-dark">
    <p className="mb-2 font-semibold text-primary dark:text-primary-light">
      Запитайте AI-консультанта
    </p>
    <p>
      Я допоможу зорієнтуватися на GlowHub, знайти потрібний розділ або підібрати
      ідею для макіяжу, поки ви очікуєте на реального візажиста.
    </p>
  </div>
);

const AiChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messageInput, setMessageInput] = useState("");
  const [optimisticMessages, setOptimisticMessages] = useState<AiChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const queryClient = useQueryClient();
  const { pathname } = useLocation();
  const { guestMode } = useAuthStore();
  const isAuthPage = pathname === "/login" || pathname === "/register";

  const { data: userResponse } = useGetApiUserMe({
    query: {
      retry: false,
      refetchOnWindowFocus: false,
      enabled: !guestMode && !isAuthPage,
    },
  });

  const user = userResponse?.data;
  const canUseChat = user?.role === UserRole.reader || user?.role === UserRole.writer;

  const {
    data: chatResponse,
    isLoading: isChatLoading,
    isError: isChatError,
    error: chatError,
  } = useQuery({
    queryKey: CHAT_QUERY_KEY,
    queryFn: getAiChat,
    enabled: canUseChat,
    refetchOnWindowFocus: false,
  });

  const messages = useMemo(
    () => chatResponse?.data.messages ?? [],
    [chatResponse?.data.messages]
  );
  const visibleMessages = useMemo(
    () => [...messages, ...optimisticMessages],
    [messages, optimisticMessages]
  );

  const sendMutation = useMutation({
    mutationFn: sendAiChatMessage,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: CHAT_QUERY_KEY });
      setOptimisticMessages([]);
    },
    onError: (error) => {
      toast.error(getErrorMessage(error));
    },
  });

  const clearMutation = useMutation({
    mutationFn: clearAiChat,
    onSuccess: () => {
      setOptimisticMessages([]);
      queryClient.invalidateQueries({ queryKey: CHAT_QUERY_KEY });
      toast.success("Історію чату очищено");
    },
    onError: () => toast.error("Не вдалося очистити чат"),
  });

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [isOpen, visibleMessages.length, sendMutation.isPending]);

  if (isAuthPage || !canUseChat) {
    return null;
  }

  const isSubmitDisabled =
    sendMutation.isPending ||
    !messageInput.trim() ||
    messageInput.length > MAX_MESSAGE_LENGTH;

  const handleSubmit = (event?: FormEvent) => {
    event?.preventDefault();

    const content = messageInput.trim();
    if (!content || isSubmitDisabled) return;

    setOptimisticMessages([
      {
        role: "user",
        content,
        createdAt: new Date().toISOString(),
      },
    ]);
    setMessageInput("");
    sendMutation.mutate(content);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      {isOpen && (
        <section className="mb-4 flex h-[min(680px,calc(100vh-7rem))] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-border/30 bg-surface/95 shadow-[0_24px_80px_-32px_rgba(0,0,0,0.45)] backdrop-blur-xl animate-scale-in dark:border-border-dark/45 dark:bg-surface-dark/95 sm:w-[420px]">
          <header className="border-b border-border/20 bg-surface-elevated/75 p-4 dark:border-border-dark/30 dark:bg-surface-elevated-dark/80">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary dark:text-primary-light">
                  GlowHub AI
                </p>
                <h2 className="font-display text-xl font-semibold text-text dark:text-text-light">
                  AI-консультант
                </h2>
                <p className="mt-1 text-xs text-text-muted dark:text-text-muted-dark">
                  Допомога по платформі та базові поради з мейкапу.
                </p>
              </div>
              <button
                type="button"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border/25 text-text-muted transition-colors hover:border-primary/45 hover:text-primary dark:border-border-dark/35 dark:text-text-muted-dark dark:hover:text-primary-light"
                aria-label="Закрити чат"
                onClick={() => setIsOpen(false)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
                  <path d="M18 6 6 18" />
                  <path d="m6 6 12 12" />
                </svg>
              </button>
            </div>
          </header>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {isChatLoading && (
              <div className="space-y-3">
                <div className="h-16 rounded-2xl bg-secondary/60 dark:bg-secondary-dark/80" />
                <div className="ml-auto h-14 w-3/4 rounded-2xl bg-primary/20" />
              </div>
            )}

            {isChatError && (
              <div className="rounded-2xl border border-error/30 bg-error/10 p-4 text-sm text-error">
                {getErrorMessage(chatError)}
              </div>
            )}

            {!isChatLoading && !isChatError && visibleMessages.length === 0 && (
              <EmptyState />
            )}

            {visibleMessages.map((message, index) => (
              <MessageBubble
                key={`${message.role}-${message.createdAt || index}-${index}`}
                message={message}
              />
            ))}

            {sendMutation.isPending && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-md border border-border/25 bg-surface-elevated px-4 py-3 text-sm text-text-muted shadow-sm dark:border-border-dark/35 dark:bg-surface-elevated-dark dark:text-text-muted-dark">
                  AI-консультант друкує...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form
            className="border-t border-border/20 bg-surface-elevated/75 p-4 dark:border-border-dark/30 dark:bg-surface-elevated-dark/80"
            onSubmit={handleSubmit}
          >
            <Textarea
              value={messageInput}
              onChange={(event) => setMessageInput(event.target.value)}
              onKeyDown={handleKeyDown}
              maxLength={MAX_MESSAGE_LENGTH}
              placeholder="Напишіть питання про GlowHub або мейкап..."
              textareaClassName="max-h-32 min-h-[76px] resize-none text-sm"
              disabled={sendMutation.isPending}
            />
            <div className="mt-3 flex items-center justify-between gap-3">
              <div className="text-xs text-text-muted dark:text-text-muted-dark">
                {messageInput.length}/{MAX_MESSAGE_LENGTH}
              </div>
              <div className="flex items-center gap-2">
                {visibleMessages.length > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => clearMutation.mutate()}
                    isLoading={clearMutation.isPending}
                    disabled={clearMutation.isPending || sendMutation.isPending}
                  >
                    Очистити
                  </Button>
                )}
                <Button
                  type="submit"
                  size="sm"
                  disabled={isSubmitDisabled}
                  isLoading={sendMutation.isPending}
                  rightIcon={
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="m22 2-7 20-4-9-9-4Z" />
                      <path d="M22 2 11 13" />
                    </svg>
                  }
                >
                  Надіслати
                </Button>
              </div>
            </div>
          </form>
        </section>
      )}

      <button
        type="button"
        className="group flex h-14 w-14 cursor-pointer items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-hover text-text-light shadow-glow transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/45 focus-visible:ring-offset-2 focus-visible:ring-offset-surface dark:focus-visible:ring-offset-surface-dark"
        aria-label={isOpen ? "Закрити AI-чат" : "Відкрити AI-чат"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
      >
        {isOpen ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
            <path d="M8 10h8" />
            <path d="M8 14h5" />
          </svg>
        )}
      </button>
    </div>
  );
};

export default AiChatWidget;
