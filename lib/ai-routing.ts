import { aiResponses, defaultAIResponse } from "@/data/ai-assistant";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  routeTo?: string;
  routeLabel?: string;
  routeExternal?: string;
  timestamp: Date;
}

export function findAIResponse(userMessage: string): Omit<ChatMessage, "id" | "timestamp" | "role"> {
  const normalized = userMessage.toLowerCase().trim();

  for (const entry of aiResponses) {
    if (entry.keywords.some((keyword) => normalized.includes(keyword))) {
      return {
        content: entry.response,
        routeTo: entry.routeTo,
        routeLabel: entry.routeLabel,
        routeExternal: entry.routeExternal,
      };
    }
  }

  return { content: defaultAIResponse };
}

export function generateMessageId(): string {
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}