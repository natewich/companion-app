"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  current: number;
  total?: number;
}

export default function ProgressBar({ current, total = 4 }: ProgressBarProps) {
  return (
    <div className="flex gap-2 px-4 pt-4">
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className="h-1 flex-1 rounded-full overflow-hidden"
          style={{ background: "rgba(255,255,255,0.15)" }}
        >
          {i < current && (
            <motion.div
              className="h-full rounded-full"
              style={{ background: "var(--color-gold)" }}
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
