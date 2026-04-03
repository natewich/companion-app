"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import ProgressBar from "@/components/ProgressBar";
import PrimaryButton from "@/components/PrimaryButton";
import StarParticles from "@/components/StarParticles";
import PillarCard from "@/components/PillarCard";
import ElementBar from "@/components/ElementBar";
import { useApp } from "@/lib/context";
import { getFateResult } from "@/lib/mock/fate";

const PILLAR_LABELS = ["Year", "Month", "Day", "Hour"];

export default function FateResultPage() {
  const router = useRouter();
  const { state, setFateResult } = useApp();
  const { profile } = state;

  useEffect(() => {
    if (!profile.fateResult) {
      const result = getFateResult(profile.birthHour);
      setFateResult(result);
    }
  }, [profile.birthHour, profile.fateResult, setFateResult]);

  const fate = profile.fateResult;
  if (!fate) return null;

  return (
    <div className="relative min-h-dvh flex flex-col">
      <StarParticles />
      <div className="relative z-10 flex flex-col flex-1">
        <ProgressBar current={2} />

        <motion.div
          className="flex-1 flex flex-col px-[var(--spacing-page)] pt-8 pb-6"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <h1 className="font-serif text-[26px] font-bold mb-6">Your Fate</h1>

          <div className="flex gap-2 mb-8">
            {fate.pillars.map((pillar, i) => (
              <PillarCard key={i} label={PILLAR_LABELS[i]} pillar={pillar} index={i} />
            ))}
          </div>

          <h2 className="font-sans text-sm font-semibold mb-3" style={{ color: "var(--color-text-secondary)" }}>
            Five Elements
          </h2>
          <div className="mb-8">
            <ElementBar elements={fate.elements} />
          </div>

          <motion.p
            className="text-sm leading-relaxed mb-8"
            style={{ color: "var(--color-text-secondary)" }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            {fate.summary}
          </motion.p>

          <div className="mt-auto">
            <PrimaryButton onClick={() => router.push("/onboarding/avatar")}>
              Next
            </PrimaryButton>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
