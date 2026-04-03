"use client";

import { motion } from "framer-motion";

interface ElementBarProps {
  elements: { wood: number; fire: number; earth: number; metal: number; water: number };
}

const ELEMENT_CONFIG = [
  { key: "wood" as const, label: "Wood", color: "#27AE60" },
  { key: "fire" as const, label: "Fire", color: "#E74C3C" },
  { key: "earth" as const, label: "Earth", color: "#F39C12" },
  { key: "metal" as const, label: "Metal", color: "#BDC3C7" },
  { key: "water" as const, label: "Water", color: "#3498DB" },
];

export default function ElementBar({ elements }: ElementBarProps) {
  return (
    <div className="flex flex-col gap-3">
      {ELEMENT_CONFIG.map((el, i) => (
        <div key={el.key} className="flex items-center gap-3">
          <span
            className="text-xs font-sans w-10 text-right"
            style={{ color: "var(--color-text-secondary)" }}
          >
            {el.label}
          </span>
          <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.1)" }}>
            <motion.div
              className="h-full rounded-full"
              style={{ background: el.color }}
              initial={{ width: 0 }}
              animate={{ width: `${elements[el.key]}%` }}
              transition={{ duration: 0.8, delay: 0.6 + i * 0.1, ease: "easeOut" }}
            />
          </div>
          <span className="text-xs font-sans w-8" style={{ color: "var(--color-text-secondary)" }}>
            {elements[el.key]}%
          </span>
        </div>
      ))}
    </div>
  );
}
