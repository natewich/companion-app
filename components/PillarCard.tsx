"use client";

import { motion } from "framer-motion";

interface PillarCardProps {
  label: string;
  pillar: string;
  index: number;
}

export default function PillarCard({ label, pillar, index }: PillarCardProps) {
  const stem = pillar[0];
  const branch = pillar[1];

  return (
    <motion.div
      className="flex-1 flex flex-col items-center gap-2 py-4 rounded-[var(--radius-card)]"
      style={{
        border: "1px solid var(--color-gold)",
        background: "rgba(212, 168, 75, 0.08)",
      }}
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.15, type: "spring", stiffness: 200 }}
    >
      <span className="text-xs font-sans" style={{ color: "var(--color-text-secondary)" }}>
        {label}
      </span>
      <span className="font-serif text-xl font-semibold" style={{ color: "var(--color-gold)" }}>
        {stem}
      </span>
      <span className="font-serif text-xl font-semibold text-white">
        {branch}
      </span>
    </motion.div>
  );
}
