"use client";

import { useState } from "react";
import BottomTabs, { TabId } from "@/components/BottomTabs";
import ChatTab from "./ChatTab";
import PlazaTab from "./PlazaTab";
import MeTab from "./MeTab";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<TabId>("chat");

  return (
    <div className="min-h-dvh pb-16">
      {activeTab === "chat" && <ChatTab />}
      {activeTab === "plaza" && <PlazaTab />}
      {activeTab === "me" && <MeTab />}
      <BottomTabs active={activeTab} onChange={setActiveTab} />
    </div>
  );
}
