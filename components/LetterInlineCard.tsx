"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { Letter } from "@/lib/types";

interface LetterInlineCardProps {
  letter: Letter;
}

export default function LetterInlineCard({ letter }: LetterInlineCardProps) {
  const router = useRouter();

  return (
    <motion.div
      className="mb-3 max-w-[85%]"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div
        className="glass gold-line-left p-3.5 cursor-pointer active:scale-[0.98] transition-transform"
        onClick={() => router.push(`/letter/${letter.id}`)}
      >
        <div className="flex gap-3">
          <div className="flex-1 min-w-0">
            <h4 className="font-serif text-sm font-bold mb-1 truncate">{letter.title}</h4>
            <p
              className="text-xs leading-relaxed line-clamp-2"
              style={{ color: "var(--color-text-secondary)" }}
            >
              {letter.preview}
            </p>
          </div>
          {letter.media.length > 0 && letter.media[0].type === "image" && (
            <div
              className="w-12 h-12 rounded-lg bg-cover bg-center flex-shrink-0"
              style={{ backgroundImage: `url(${letter.media[0].url})` }}
            />
          )}
        </div>
      </div>
    </motion.div>
  );
}
