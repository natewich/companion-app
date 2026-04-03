"use client";

import { motion, AnimatePresence } from "framer-motion";
import { AvatarOption } from "@/lib/types";

interface AvatarGridProps {
  avatars: AvatarOption[];
  selected: Set<string>;
  onToggle: (id: string) => void;
  maxSelect: number;
}

export default function AvatarGrid({ avatars, selected, onToggle, maxSelect }: AvatarGridProps) {
  return (
    <div className="grid grid-cols-3 gap-2">
      <AnimatePresence mode="popLayout">
        {avatars.map((avatar, i) => {
          const isSelected = selected.has(avatar.id);
          const isDisabled = !isSelected && selected.size >= maxSelect;

          return (
            <motion.button
              key={avatar.id}
              onClick={() => !isDisabled && onToggle(avatar.id)}
              className="relative aspect-square rounded-[var(--radius-card)] overflow-hidden"
              style={{
                border: isSelected
                  ? "2px solid var(--color-gold)"
                  : "1px solid rgba(255,255,255,0.15)",
                opacity: isDisabled ? 0.4 : 1,
              }}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{
                opacity: isDisabled ? 0.4 : 1,
                scale: isSelected ? 1.05 : 1,
              }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{
                duration: 0.3,
                delay: i * 0.05,
                type: "spring",
                stiffness: 300,
                damping: 20,
              }}
              whileTap={{ scale: 0.95 }}
            >
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(135deg, ${avatar.gradient[0]}, ${avatar.gradient[1]})`,
                }}
              />

              <div className="absolute inset-0 flex items-center justify-center">
                <ShapePlaceholder shape={avatar.shape} />
              </div>

              <div className="absolute bottom-0 inset-x-0 py-1.5 text-center text-xs font-sans font-medium text-white bg-gradient-to-t from-black/50 to-transparent">
                {avatar.label}
              </div>

              {isSelected && (
                <motion.div
                  className="absolute inset-0 animate-gold-pulse"
                  style={{ borderRadius: "var(--radius-card)" }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                />
              )}
            </motion.button>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

function ShapePlaceholder({ shape }: { shape: AvatarOption["shape"] }) {
  const size = "40%";
  const baseStyle = "opacity-30 border-2 border-white";

  switch (shape) {
    case "circle":
      return <div className={baseStyle} style={{ width: size, aspectRatio: "1", borderRadius: "50%" }} />;
    case "diamond":
      return <div className={baseStyle} style={{ width: size, aspectRatio: "1", transform: "rotate(45deg)" }} />;
    case "hexagon":
      return <div className={baseStyle} style={{ width: size, aspectRatio: "1", borderRadius: "25%", transform: "rotate(30deg)" }} />;
    case "square":
      return <div className={baseStyle} style={{ width: size, aspectRatio: "1" }} />;
    case "triangle":
      return (
        <div style={{ width: 0, height: 0, borderLeft: "20px solid transparent", borderRight: "20px solid transparent", borderBottom: "35px solid rgba(255,255,255,0.3)" }} />
      );
    default:
      return <div className={baseStyle} style={{ width: size, aspectRatio: "1", borderRadius: "30%" }} />;
  }
}
