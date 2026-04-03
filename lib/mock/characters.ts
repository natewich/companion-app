import { CompanionCharacter } from "../types";

export const characters: CompanionCharacter[] = [
  {
    id: "char-1",
    name: "Lyra",
    personality: "Gentle yet perceptive — sees the unsaid",
    fateConnection: "Born of Water, tempered by Fire — mirrors your Ren-Wu pillar",
    avatarUrl: "/avatars/placeholder-avatar.svg",
    fullBodyUrl: "/avatars/placeholder-full.svg",
  },
  {
    id: "char-2",
    name: "Soren",
    personality: "Quiet intensity — thinks in constellations",
    fateConnection: "Rooted in Metal, drawn to Wood — complements your Jia-Zi axis",
    avatarUrl: "/avatars/placeholder-avatar.svg",
    fullBodyUrl: "/avatars/placeholder-full.svg",
  },
  {
    id: "char-3",
    name: "Aria",
    personality: "Warm and direct — cuts through noise with care",
    fateConnection: "Fire at her core, Earth in her bones — steadies your Water-heavy chart",
    avatarUrl: "/avatars/placeholder-avatar.svg",
    fullBodyUrl: "/avatars/placeholder-full.svg",
  },
];

export function getCharacterForAvatar(_avatarId: string): CompanionCharacter {
  const index = _avatarId.charCodeAt(_avatarId.length - 1) % characters.length;
  return characters[index];
}
