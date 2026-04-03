"use client";

import { useState } from "react";
import { PaperPlaneRight } from "@phosphor-icons/react";

interface ChatInputProps {
  onSend: (text: string) => void;
}

export default function ChatInput({ onSend }: ChatInputProps) {
  const [text, setText] = useState("");

  function handleSend() {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setText("");
  }

  return (
    <div
      className="fixed bottom-16 inset-x-0 z-40 flex items-center gap-2 px-[var(--spacing-page)] py-3"
      style={{
        background: "rgba(42, 27, 94, 0.95)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 -1px 0 rgba(255,255,255,0.05)",
      }}
    >
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
        placeholder="Say something..."
        className="flex-1 h-10 rounded-[var(--radius-input)] bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.15)] text-white text-sm px-3 font-sans placeholder:text-[rgba(255,255,255,0.3)]"
      />
      <button
        onClick={handleSend}
        className="w-10 h-10 flex items-center justify-center rounded-full"
        style={{ background: text.trim() ? "var(--color-secondary)" : "rgba(255,255,255,0.08)" }}
      >
        <PaperPlaneRight size={18} weight="fill" />
      </button>
    </div>
  );
}
