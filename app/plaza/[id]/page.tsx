"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft } from "@phosphor-icons/react";
import Image from "next/image";
import PrimaryButton from "@/components/PrimaryButton";
import { plazaRequests } from "@/lib/mock/requests";

const STAGE_ORDER: string[] = ["draft", "defined", "tradeable"];

export default function PlazaDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const request = plazaRequests.find((r) => r.id === id);

  if (!request) return null;

  const stageIndex = STAGE_ORDER.indexOf(request.stage);

  return (
    <motion.div
      className="min-h-dvh flex flex-col"
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div className="flex items-center gap-3 px-[var(--spacing-page)] pt-4 pb-3">
        <button onClick={() => router.back()} className="p-1">
          <ArrowLeft size={24} weight="bold" />
        </button>
        <h1 className="font-serif text-lg font-bold truncate">{request.title}</h1>
      </div>

      <div className="flex-1 px-[var(--spacing-page)] pb-24">
        <div className="flex items-center gap-2 mb-6">
          <Image
            src="/avatars/placeholder-avatar.svg"
            alt={request.companionName}
            width={32}
            height={32}
            className="rounded-full"
          />
          <span className="text-sm font-sans">{request.companionName}</span>
        </div>

        <p className="text-sm leading-relaxed mb-8" style={{ color: "var(--color-text-secondary)" }}>
          {request.description}
        </p>

        <div className="mb-8">
          <p className="text-xs font-sans font-medium mb-3" style={{ color: "var(--color-text-secondary)" }}>
            Stage
          </p>
          <div className="flex items-center gap-2">
            {STAGE_ORDER.map((stage, i) => (
              <div key={stage} className="flex items-center gap-2 flex-1">
                <div
                  className="h-1.5 flex-1 rounded-full"
                  style={{
                    background: i <= stageIndex
                      ? "var(--color-gold)"
                      : "rgba(255,255,255,0.1)",
                  }}
                />
                <span
                  className="text-[10px] font-sans capitalize"
                  style={{
                    color: i <= stageIndex
                      ? "var(--color-gold)"
                      : "var(--color-text-secondary)",
                  }}
                >
                  {stage}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 inset-x-0 p-[var(--spacing-page)] pb-8" style={{ background: "linear-gradient(transparent, var(--color-primary-dark))" }}>
        <PrimaryButton onClick={() => router.back()}>
          Inquire
        </PrimaryButton>
      </div>
    </motion.div>
  );
}
