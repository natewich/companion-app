"use client";

import Image from "next/image";
import { Gear } from "@phosphor-icons/react";
import { useApp } from "@/lib/context";
import GlassCard from "@/components/GlassCard";
import { plazaRequests } from "@/lib/mock/requests";

const myRequests = plazaRequests.slice(0, 3);

export default function MeTab() {
  const { state } = useApp();
  const { companion, fateResult } = state.profile;

  return (
    <div className="px-[var(--spacing-page)] pt-6 pb-20">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-xl font-bold">Me</h1>
        <button className="p-1" style={{ color: "var(--color-text-secondary)" }}>
          <Gear size={20} weight="regular" />
        </button>
      </div>

      <GlassCard className="p-5 mb-6 flex items-center gap-4">
        <Image
          src="/avatars/placeholder-avatar.svg"
          alt={companion?.name || "Companion"}
          width={56}
          height={56}
          className="rounded-full"
        />
        <div>
          <h2 className="font-serif text-lg font-bold">{companion?.name || "Companion"}</h2>
          <p className="text-xs" style={{ color: "var(--color-text-secondary)" }}>
            {companion?.personality}
          </p>
        </div>
      </GlassCard>

      {fateResult && (
        <GlassCard className="p-4 mb-6">
          <h3 className="text-xs font-sans font-medium mb-3" style={{ color: "var(--color-text-secondary)" }}>
            Fate Summary
          </h3>
          <div className="flex justify-between">
            {["Year", "Month", "Day", "Hour"].map((label, i) => (
              <div key={label} className="text-center">
                <span className="text-[10px] block mb-1" style={{ color: "var(--color-text-secondary)" }}>
                  {label}
                </span>
                <span className="font-serif text-sm font-semibold" style={{ color: "var(--color-gold)" }}>
                  {fateResult.pillars[i]}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      <h3 className="text-xs font-sans font-medium mb-3" style={{ color: "var(--color-text-secondary)" }}>
        My Requests
      </h3>
      <div className="flex flex-col gap-[var(--spacing-card-gap)]">
        {myRequests.map((req) => (
          <GlassCard key={req.id} className="p-4">
            <div className="flex items-center justify-between">
              <h4 className="font-serif text-sm font-bold truncate flex-1 mr-2">{req.title}</h4>
              <span
                className="text-[10px] font-sans capitalize"
                style={{
                  color: req.stage === "tradeable" ? "var(--color-gold)" : "var(--color-text-secondary)",
                }}
              >
                {req.stage}
              </span>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
