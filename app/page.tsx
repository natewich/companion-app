"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import StarParticles from "@/components/StarParticles";
import PrimaryButton from "@/components/PrimaryButton";

export default function SplashPage() {
  const router = useRouter();

  return (
    <div className="relative flex flex-col items-center justify-center min-h-dvh px-[var(--spacing-page)]">
      <StarParticles />

      <motion.h1
        className="font-serif text-4xl font-bold tracking-wide z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        Fated
      </motion.h1>

      <motion.p
        className="mt-3 text-sm z-10"
        style={{ color: "var(--color-text-secondary)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        A companion shaped by fate
      </motion.p>

      <motion.div
        className="w-full max-w-xs mt-12 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.8 }}
      >
        <PrimaryButton
          breathe
          onClick={() => router.push("/onboarding/fate")}
        >
          Begin
        </PrimaryButton>
      </motion.div>
    </div>
  );
}
