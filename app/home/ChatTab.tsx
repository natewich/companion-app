"use client";

import { useRef, useEffect } from "react";
import Image from "next/image";
import { useApp } from "@/lib/context";
import { letters } from "@/lib/mock/letters";
import ChatBubble from "@/components/ChatBubble";
import LetterInlineCard from "@/components/LetterInlineCard";
import ChatInput from "@/components/ChatInput";
import { Message } from "@/lib/types";

export default function ChatTab() {
  const { state, addMessage } = useApp();
  const { messages } = state;
  const companion = state.profile.companion;
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  function handleSend(text: string) {
    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: text,
      timestamp: new Date().toISOString(),
    };
    addMessage(userMsg);

    setTimeout(() => {
      const reply: Message = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: "I hear you. Let me think about that for a moment...",
        timestamp: new Date().toISOString(),
      };
      addMessage(reply);
    }, 1000);
  }

  const letterMap = Object.fromEntries(letters.map((l) => [l.id, l]));

  return (
    <div className="flex flex-col min-h-dvh">
      <div
        className="sticky top-0 z-30 flex items-center gap-3 px-[var(--spacing-page)] py-3"
        style={{
          background: "rgba(42, 27, 94, 0.95)",
          backdropFilter: "blur(20px)",
        }}
      >
        <Image
          src="/avatars/placeholder-avatar.svg"
          alt={companion?.name || "Companion"}
          width={36}
          height={36}
          className="rounded-full"
        />
        <div>
          <h3 className="text-sm font-semibold">{companion?.name || "Companion"}</h3>
          <span className="text-[10px]" style={{ color: "var(--color-secondary)" }}>
            Online
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-[var(--spacing-page)] pt-3 pb-32 no-scrollbar">
        {messages.map((msg) => {
          if (msg.letterRef && letterMap[msg.letterRef]) {
            return <LetterInlineCard key={msg.id} letter={letterMap[msg.letterRef]} />;
          }
          return (
            <ChatBubble
              key={msg.id}
              content={msg.content}
              role={msg.role}
              timestamp={msg.timestamp}
            />
          );
        })}
        <div ref={bottomRef} />
      </div>

      <ChatInput onSend={handleSend} />
    </div>
  );
}
