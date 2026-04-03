"use client";

import { ChatCircle, Storefront, User } from "@phosphor-icons/react";

export type TabId = "chat" | "plaza" | "me";

interface BottomTabsProps {
  active: TabId;
  onChange: (tab: TabId) => void;
}

const TABS: { id: TabId; label: string; Icon: typeof ChatCircle }[] = [
  { id: "chat", label: "Chat", Icon: ChatCircle },
  { id: "plaza", label: "Plaza", Icon: Storefront },
  { id: "me", label: "Me", Icon: User },
];

export default function BottomTabs({ active, onChange }: BottomTabsProps) {
  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-50 flex items-center justify-around h-16 px-4"
      style={{
        background: "rgba(42, 27, 94, 0.95)",
        backdropFilter: "blur(20px)",
        boxShadow: "0 -1px 0 rgba(255,255,255,0.08)",
      }}
    >
      {TABS.map(({ id, label, Icon }) => (
        <button
          key={id}
          onClick={() => onChange(id)}
          className="flex flex-col items-center gap-0.5 py-1 px-4"
          style={{ opacity: active === id ? 1 : 0.5 }}
        >
          <Icon size={24} weight="regular" />
          <span className="text-[11px] font-sans">{label}</span>
        </button>
      ))}
    </nav>
  );
}
