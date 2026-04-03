"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { X } from "@phosphor-icons/react";
import Image from "next/image";
import { useApp } from "@/lib/context";
import { letters } from "@/lib/mock/letters";

export default function LetterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { state } = useApp();
  const companion = state.profile.companion;

  const letter = letters.find((l) => l.id === id);
  if (!letter) return null;

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col"
      style={{ background: "linear-gradient(180deg, var(--color-primary-dark), var(--color-primary-light))" }}
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div className="flex items-center justify-between px-[var(--spacing-page)] pt-4 pb-2">
        <button onClick={() => router.back()} className="p-1">
          <X size={24} weight="bold" />
        </button>
        <span className="text-xs font-sans" style={{ color: "var(--color-text-secondary)" }}>
          {letter.date}
        </span>
        <div className="w-6" />
      </div>

      <div className="flex-1 overflow-y-auto px-[var(--spacing-page)] pb-24 no-scrollbar">
        <div className="flex items-center gap-3 mb-6">
          <Image
            src="/avatars/placeholder-avatar.svg"
            alt={companion?.name || "Companion"}
            width={40}
            height={40}
            className="rounded-full"
          />
          <span className="text-sm font-semibold">{companion?.name || "Companion"}</span>
        </div>

        <h1 className="font-serif text-2xl font-bold mb-6">{letter.title}</h1>

        {letter.content.split("\n\n").map((para, i) => (
          <p
            key={i}
            className="text-sm leading-relaxed mb-4"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {para}
          </p>
        ))}

        {letter.media.map((m, i) => (
          <div key={i} className="my-6">
            {m.type === "image" && (
              <div className="rounded-[var(--radius-card)] overflow-hidden">
                <img src={m.url} alt="" className="w-full" />
              </div>
            )}
            {m.type === "video" && (
              <video
                src={m.url}
                controls
                className="w-full rounded-[var(--radius-card)]"
              />
            )}
          </div>
        ))}
      </div>

      <div className="fixed bottom-0 inset-x-0 p-[var(--spacing-page)] pb-8" style={{ background: "linear-gradient(transparent, var(--color-primary-dark))" }}>
        <button
          onClick={() => router.back()}
          className="w-full h-12 rounded-[var(--radius-button)] font-sans font-medium text-sm"
          style={{
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
        >
          Reply
        </button>
      </div>
    </motion.div>
  );
}
