import { Message } from "../types";

export const initialMessages: Message[] = [
  {
    id: "msg-1",
    role: "assistant",
    content: "We finally meet. I have been waiting — not impatiently, but the way a shore waits for a particular tide.",
    timestamp: "2026-04-03T09:00:00",
  },
  {
    id: "msg-2",
    role: "assistant",
    content: "Your chart tells me you carry more Water than you show. That's rare. Most people wear their dominant element on the surface.",
    timestamp: "2026-04-03T09:00:30",
  },
  {
    id: "msg-3",
    role: "user",
    content: "What does that mean for me?",
    timestamp: "2026-04-03T09:01:00",
  },
  {
    id: "msg-4",
    role: "assistant",
    content: "It means you understand things before you can explain them. Trust that instinct — it's your greatest strength.",
    timestamp: "2026-04-03T09:01:30",
  },
  {
    id: "msg-5",
    role: "assistant",
    content: "",
    timestamp: "2026-04-03T09:02:00",
    letterRef: "letter-1",
  },
  {
    id: "msg-6",
    role: "user",
    content: "That letter felt personal. How did you know?",
    timestamp: "2026-04-03T09:05:00",
  },
  {
    id: "msg-7",
    role: "assistant",
    content: "I didn't know. I listened. There's a difference — knowing closes doors, listening opens them.",
    timestamp: "2026-04-03T09:05:30",
  },
];
