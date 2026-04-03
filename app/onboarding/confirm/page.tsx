"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import ProgressBar from "@/components/ProgressBar";
import PrimaryButton from "@/components/PrimaryButton";
import GlassCard from "@/components/GlassCard";
import StarParticles from "@/components/StarParticles";
import { useApp } from "@/lib/context";
import { getCharacterForAvatar } from "@/lib/mock/characters";

function ConfirmContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const avatarId = searchParams.get("avatar") || "r4-1";
  const { state, setCompanion } = useApp();

  useEffect(() => {
    if (!state.profile.companion) {
      const character = getCharacterForAvatar(avatarId);
      setCompanion(character);
    }
  }, [avatarId, state.profile.companion, setCompanion]);

  const companion = state.profile.companion;
  if (!companion) return null;

  function handleStart() {
    router.push("/home");
  }

  return (
    <div className="relative min-h-dvh flex flex-col">
      <StarParticles />
      <div className="relative z-10 flex flex-col flex-1">
        <ProgressBar current={4} />

        <div className="flex-1 flex flex-col px-[var(--spacing-page)] pt-4 pb-6">
          <motion.div
            className="relative flex-[0_0_55%] flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
          >
            <div
              className="absolute w-48 h-48 rounded-full"
              style={{
                background: "radial-gradient(circle, rgba(232,160,191,0.3) 0%, transparent 70%)",
                filter: "blur(30px)",
              }}
            />
            <Image
              src="/avatars/placeholder-full.svg"
              alt={companion.name}
              width={180}
              height={360}
              className="relative z-10"
              priority
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
          >
            <GlassCard className="p-5 mb-6">
              <h2 className="font-serif text-xl font-bold mb-1">{companion.name}</h2>
              <p className="text-sm mb-3" style={{ color: "var(--color-text-secondary)" }}>
                {companion.personality}
              </p>
              <p className="text-xs italic" style={{ color: "var(--color-gold)" }}>
                {companion.fateConnection}
              </p>
            </GlassCard>
          </motion.div>

          <div className="mt-auto flex flex-col gap-3">
            <PrimaryButton onClick={handleStart}>
              Start Our Story
            </PrimaryButton>
            <button
              onClick={() => router.push("/onboarding/avatar")}
              className="text-sm font-sans text-center"
              style={{ color: "var(--color-text-secondary)" }}
            >
              Reshape
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ConfirmPage() {
  return (
    <Suspense>
      <ConfirmContent />
    </Suspense>
  );
}
