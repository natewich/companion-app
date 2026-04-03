import { FateResult } from "../types";

const fateResults: Record<string, FateResult> = {
  default: {
    pillars: ["甲子", "丙寅", "壬午", "庚戌"],
    elements: { wood: 25, fire: 30, earth: 15, metal: 20, water: 10 },
    summary:
      "Your chart flows with Fire and Wood — a spirit of creative ambition tempered by steady Earth. You seek deep connections and thrive when your warmth finds resonance in others.",
  },
  morning: {
    pillars: ["乙丑", "丁卯", "癸未", "甲寅"],
    elements: { wood: 35, fire: 20, earth: 20, metal: 10, water: 15 },
    summary:
      "Wood dominates your chart, drawing you toward growth and expansion. Morning light fuels your natural optimism — but your Water root craves stillness beneath the surface.",
  },
  afternoon: {
    pillars: ["丙辰", "戊午", "甲申", "丙午"],
    elements: { wood: 15, fire: 40, earth: 20, metal: 15, water: 10 },
    summary:
      "Fire blazes through your pillars — passion, visibility, and bold expression define your path. A trace of Metal keeps your edge sharp. You burn bright, but remember to rest.",
  },
  evening: {
    pillars: ["庚申", "壬子", "丙寅", "戊戌"],
    elements: { wood: 10, fire: 15, earth: 20, metal: 30, water: 25 },
    summary:
      "Metal and Water shape your essence — precise, reflective, and deeply intuitive. You see patterns others miss. Your evening birth gifts you with a contemplative strength.",
  },
};

export function getFateResult(birthHour: number): FateResult {
  if (birthHour >= 5 && birthHour < 12) return fateResults.morning;
  if (birthHour >= 12 && birthHour < 18) return fateResults.afternoon;
  if (birthHour >= 18 && birthHour < 23) return fateResults.evening;
  return fateResults.default;
}
