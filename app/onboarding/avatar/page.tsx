"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import ProgressBar from "@/components/ProgressBar";
import PrimaryButton from "@/components/PrimaryButton";
import StarParticles from "@/components/StarParticles";
import AvatarGrid from "@/components/AvatarGrid";
import { allRounds } from "@/lib/mock/avatars";

const ROUND_PROMPTS = [
  { title: "Round 1", subtitle: "Pick up to 3" },
  { title: "Round 2", subtitle: "Getting closer" },
  { title: "Round 3", subtitle: "Almost there" },
  { title: "Final", subtitle: "Choose one" },
];

export default function AvatarPage() {
  const router = useRouter();
  const [round, setRound] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const isFinalRound = round === allRounds.length - 1;
  const maxSelect = isFinalRound ? 1 : 3;
  const prompt = ROUND_PROMPTS[round];

  const handleToggle = useCallback(
    (id: string) => {
      setSelected((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
        } else if (next.size < maxSelect) {
          next.add(id);
        }
        return next;
      });
    },
    [maxSelect]
  );

  function handleNext() {
    if (isFinalRound) {
      const chosenId = Array.from(selected)[0];
      router.push(`/onboarding/confirm?avatar=${chosenId}`);
    } else {
      setRound((r) => r + 1);
      setSelected(new Set());
    }
  }

  return (
    <div className="relative min-h-dvh flex flex-col">
      <StarParticles />
      <div className="relative z-10 flex flex-col flex-1">
        <ProgressBar current={3} />

        <div className="flex-1 flex flex-col px-[var(--spacing-page)] pt-8 pb-6">
          <h1 className="font-serif text-[26px] font-bold mb-1">Shape Your Companion</h1>

          <AnimatePresence mode="wait">
            <motion.div
              key={round}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.25 }}
            >
              <p className="text-sm mb-6" style={{ color: "var(--color-text-secondary)" }}>
                <span style={{ color: "var(--color-gold)" }}>{prompt.title}</span>
                {" / "}
                {prompt.subtitle}
              </p>

              <AvatarGrid
                avatars={allRounds[round]}
                selected={selected}
                onToggle={handleToggle}
                maxSelect={maxSelect}
              />
            </motion.div>
          </AnimatePresence>

          <div className="mt-auto pt-6">
            <PrimaryButton
              onClick={handleNext}
              disabled={selected.size === 0}
            >
              {isFinalRound ? "Confirm" : "Next Round"}
            </PrimaryButton>
          </div>
        </div>
      </div>
    </div>
  );
}
