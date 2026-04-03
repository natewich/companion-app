"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PrimaryButtonProps {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  breathe?: boolean;
  className?: string;
}

export default function PrimaryButton({
  children,
  onClick,
  disabled = false,
  breathe = false,
  className = "",
}: PrimaryButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`
        w-full h-12 rounded-[var(--radius-button)] font-sans font-medium text-sm text-white
        bg-gradient-to-r from-[var(--color-secondary)] to-[var(--color-secondary-dark)]
        disabled:opacity-40 disabled:cursor-not-allowed
        btn-glow ${breathe ? "animate-breathe" : ""}
        ${className}
      `}
      whileTap={disabled ? {} : { scale: 0.97 }}
    >
      {children}
    </motion.button>
  );
}
