"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import ProgressBar from "@/components/ProgressBar";
import PrimaryButton from "@/components/PrimaryButton";
import StarParticles from "@/components/StarParticles";
import { useApp } from "@/lib/context";

const SHICHEN = [
  { label: "Zi (23-1)", range: [23, 0] },
  { label: "Chou (1-3)", range: [1, 2] },
  { label: "Yin (3-5)", range: [3, 4] },
  { label: "Mao (5-7)", range: [5, 6] },
  { label: "Chen (7-9)", range: [7, 8] },
  { label: "Si (9-11)", range: [9, 10] },
  { label: "Wu (11-13)", range: [11, 12] },
  { label: "Wei (13-15)", range: [13, 14] },
  { label: "Shen (15-17)", range: [15, 16] },
  { label: "You (17-19)", range: [17, 18] },
  { label: "Xu (19-21)", range: [19, 20] },
  { label: "Hai (21-23)", range: [21, 22] },
];

export default function FateInputPage() {
  const router = useRouter();
  const { setBirthInfo } = useApp();

  const [year, setYear] = useState("1995");
  const [month, setMonth] = useState("1");
  const [day, setDay] = useState("1");
  const [shichenIndex, setShichenIndex] = useState(0);
  const [place, setPlace] = useState("");

  const canContinue = place.trim().length > 0;

  function handleContinue() {
    const date = `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
    const hour = SHICHEN[shichenIndex].range[0];
    setBirthInfo(date, hour, place.trim());
    router.push("/onboarding/result");
  }

  const years = Array.from({ length: 50 }, (_, i) => String(1970 + i));
  const months = Array.from({ length: 12 }, (_, i) => String(i + 1));
  const days = Array.from({ length: 31 }, (_, i) => String(i + 1));

  const selectClass =
    "flex-1 h-11 rounded-[var(--radius-input)] bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.15)] text-white text-sm px-3 font-sans appearance-none";

  return (
    <div className="relative min-h-dvh flex flex-col">
      <StarParticles />
      <div className="relative z-10 flex flex-col flex-1">
        <ProgressBar current={1} />

        <motion.div
          className="flex-1 flex flex-col px-[var(--spacing-page)] pt-8 pb-6"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          <h1 className="font-serif text-[26px] font-bold mb-2">Your Birth</h1>
          <p className="text-sm mb-8" style={{ color: "var(--color-text-secondary)" }}>
            We recommend using your real birth info
          </p>

          <label className="text-xs font-medium mb-2" style={{ color: "var(--color-text-secondary)" }}>
            Date of Birth
          </label>
          <div className="flex gap-2 mb-5">
            <select value={year} onChange={(e) => setYear(e.target.value)} className={selectClass}>
              {years.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
            <select value={month} onChange={(e) => setMonth(e.target.value)} className={selectClass}>
              {months.map((m) => (
                <option key={m} value={m}>
                  {m.padStart(2, "0")}
                </option>
              ))}
            </select>
            <select value={day} onChange={(e) => setDay(e.target.value)} className={selectClass}>
              {days.map((d) => (
                <option key={d} value={d}>
                  {d.padStart(2, "0")}
                </option>
              ))}
            </select>
          </div>

          <label className="text-xs font-medium mb-2" style={{ color: "var(--color-text-secondary)" }}>
            Birth Hour
          </label>
          <select
            value={shichenIndex}
            onChange={(e) => setShichenIndex(Number(e.target.value))}
            className={`${selectClass} w-full mb-5`}
          >
            {SHICHEN.map((s, i) => (
              <option key={i} value={i}>
                {s.label}
              </option>
            ))}
          </select>

          <label className="text-xs font-medium mb-2" style={{ color: "var(--color-text-secondary)" }}>
            Birth Place
          </label>
          <input
            type="text"
            value={place}
            onChange={(e) => setPlace(e.target.value)}
            placeholder="e.g. Shanghai"
            className="h-11 rounded-[var(--radius-input)] bg-[rgba(255,255,255,0.08)] border border-[rgba(255,255,255,0.15)] text-white text-sm px-3 font-sans placeholder:text-[rgba(255,255,255,0.3)] mb-5"
          />

          <div className="mt-auto">
            <PrimaryButton onClick={handleContinue} disabled={!canContinue}>
              Continue
            </PrimaryButton>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
