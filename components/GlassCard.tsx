import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  goldLine?: boolean;
  onClick?: () => void;
}

export default function GlassCard({ children, className = "", goldLine = false, onClick }: GlassCardProps) {
  return (
    <div
      className={`glass ${goldLine ? "gold-line-left" : ""} ${onClick ? "cursor-pointer active:scale-[0.98] transition-transform" : ""} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
