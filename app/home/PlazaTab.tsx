"use client";

import { Funnel } from "@phosphor-icons/react";
import { plazaRequests } from "@/lib/mock/requests";
import RequestCard from "@/components/RequestCard";

export default function PlazaTab() {
  return (
    <div className="px-[var(--spacing-page)] pt-6">
      <div className="flex items-center justify-between mb-5">
        <h1 className="font-serif text-xl font-bold">Plaza</h1>
        <button className="p-1" style={{ color: "var(--color-text-secondary)" }}>
          <Funnel size={20} weight="regular" />
        </button>
      </div>

      <div className="flex flex-col gap-[var(--spacing-card-gap)] pb-20">
        {plazaRequests.map((req) => (
          <RequestCard key={req.id} request={req} />
        ))}
      </div>
    </div>
  );
}
