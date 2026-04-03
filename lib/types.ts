export interface UserProfile {
  birthDate: string;
  birthHour: number;
  birthPlace: string;
  fateResult: FateResult | null;
  companion: CompanionCharacter | null;
}

export interface FateResult {
  pillars: [string, string, string, string];
  elements: {
    wood: number;
    fire: number;
    earth: number;
    metal: number;
    water: number;
  };
  summary: string;
}

export interface CompanionCharacter {
  id: string;
  name: string;
  personality: string;
  fateConnection: string;
  avatarUrl: string;
  fullBodyUrl: string;
}

export interface AvatarOption {
  id: string;
  label: string;
  gradient: [string, string];
  shape: "circle" | "diamond" | "hexagon" | "square" | "triangle" | "star" | "pentagon" | "octagon" | "cross";
}

export interface Letter {
  id: string;
  date: string;
  title: string;
  content: string;
  media: { type: "image" | "video"; url: string }[];
  preview: string;
}

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  letterRef?: string;
}

export interface PlazaRequest {
  id: string;
  title: string;
  description: string;
  stage: "draft" | "defined" | "tradeable";
  companionAvatar: string;
  companionName: string;
}
