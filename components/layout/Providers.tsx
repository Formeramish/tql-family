"use client";

import { ThemeProvider } from "./ThemeProvider";
import { AIAssistant } from "@/components/ai-assistant/AIAssistant";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      {children}
      <AIAssistant />
    </ThemeProvider>
  );
}