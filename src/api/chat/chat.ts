import { customInstance } from "../custom-instance";

export type AiChatMessageRole = "user" | "assistant";

export interface AiChatMessage {
  role: AiChatMessageRole;
  content: string;
  createdAt?: string;
}

export interface AiChatSession {
  id?: string;
  user?: string;
  messages: AiChatMessage[];
  createdAt?: string;
  updatedAt?: string;
}

export interface SendAiChatMessageResponse {
  message?: AiChatMessage;
  messages: AiChatMessage[];
}

export const getAiChat = () => {
  return customInstance<AiChatSession>({
    url: "/api/chat",
    method: "GET",
  });
};

export const sendAiChatMessage = (content: string) => {
  return customInstance<SendAiChatMessageResponse>({
    url: "/api/chat/messages",
    method: "POST",
    data: { content },
  });
};

export const clearAiChat = () => {
  return customInstance<AiChatSession>({
    url: "/api/chat",
    method: "DELETE",
  });
};
