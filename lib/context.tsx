"use client";

import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { UserProfile, FateResult, CompanionCharacter, Message } from "./types";
import { initialMessages } from "./mock/messages";

interface AppState {
  profile: UserProfile;
  messages: Message[];
}

interface AppContextType {
  state: AppState;
  setBirthInfo: (date: string, hour: number, place: string) => void;
  setFateResult: (result: FateResult) => void;
  setCompanion: (character: CompanionCharacter) => void;
  addMessage: (message: Message) => void;
  isOnboarded: boolean;
}

const defaultProfile: UserProfile = {
  birthDate: "",
  birthHour: -1,
  birthPlace: "",
  fateResult: null,
  companion: null,
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>({
    profile: defaultProfile,
    messages: initialMessages,
  });

  const setBirthInfo = useCallback((date: string, hour: number, place: string) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, birthDate: date, birthHour: hour, birthPlace: place },
    }));
  }, []);

  const setFateResult = useCallback((result: FateResult) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, fateResult: result },
    }));
  }, []);

  const setCompanion = useCallback((character: CompanionCharacter) => {
    setState((prev) => ({
      ...prev,
      profile: { ...prev.profile, companion: character },
    }));
  }, []);

  const addMessage = useCallback((message: Message) => {
    setState((prev) => ({
      ...prev,
      messages: [...prev.messages, message],
    }));
  }, []);

  const isOnboarded = state.profile.companion !== null;

  return (
    <AppContext.Provider
      value={{ state, setBirthInfo, setFateResult, setCompanion, addMessage, isOnboarded }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
}
