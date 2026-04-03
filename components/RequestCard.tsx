"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { PlazaRequest } from "@/lib/types";

const STAGE_STYLES: Record<PlazaRequest["stage"], { label: string; color: string; bg: string }> = {
  draft: { label: "Draft", color: "rgba(255,255,255,0.5)", bg: "rgba(255,255,255,0.08)" },
  defined: { label: "Defined", color: "#FFFFFF", bg: "rgba(255,255,255,0.12)" },
  tradeable: { label: "Tradeable", color: "var(--color-gold)", bg: "rgba(212,168,75,0.15)" },
};

interface RequestCardProps {
  request: PlazaRequest;
}

export default function RequestCard({ request }: RequestCardProps) {
  const router = useRouter();
  const stage = STAGE_STYLES[request.stage];

  return (
    <div
      className="glass p-4 cursor-pointer active:scale-[0.98] transition-transform"
      onClick={() => router.push(`/plaza/${request.id}`)}
    >
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-serif text-base font-bold flex-1 mr-2 truncate">{request.title}</h3>
        <span
          className="text-[10px] font-sans font-medium px-2 py-0.5 rounded-full flex-shrink-0"
          style={{ color: stage.color, background: stage.bg }}
        >
          {stage.label}
        </span>
      </div>

      <p
        className="text-xs leading-relaxed line-clamp-2 mb-3"
        style={{ color: "var(--color-text-secondary)" }}
      >
        {request.description}
      </p>

      <div className="flex items-center gap-2">
        <Image
          src="/avatars/placeholder-avatar.svg"
          alt={request.companionName}
          width={20}
          height={20}
          className="rounded-full"
        />
        <span className="text-[11px] font-sans" style={{ color: "var(--color-text-secondary)" }}>
          {request.companionName}
        </span>
      </div>
    </div>
  );
}
