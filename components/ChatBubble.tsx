"use client";

import { motion } from "framer-motion";

interface ChatBubbleProps {
  content: string;
  role: "user" | "assistant";
  timestamp: string;
}

export default function ChatBubble({ content, role }: ChatBubbleProps) {
  const isUser = role === "user";

  return (
    <motion.div
      className={`flex ${isUser ? "justify-end" : "justify-start"} mb-3`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div
        className="max-w-[80%] px-4 py-2.5 text-sm leading-relaxed"
        style={{
          background: isUser
            ? "linear-gradient(135deg, var(--color-secondary), var(--color-secondary-dark))"
            : "var(--color-surface-elevated)",
          borderRadius: isUser
            ? "var(--radius-bubble) var(--radius-bubble-sender) var(--radius-bubble) var(--radius-bubble)"
            : "var(--radius-bubble-sender) var(--radius-bubble) var(--radius-bubble) var(--radius-bubble)",
          color: "var(--color-text-primary)",
        }}
      >
        {content}
      </div>
    </motion.div>
  );
}
