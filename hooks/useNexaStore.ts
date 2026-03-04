import { create } from "zustand";

export type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

type NexaState = {
  userName: string;
  introDone: boolean;
  isLoggedIn: boolean;
  darkMode: boolean;
  messages: Message[];
  isThinking: boolean;
  setUserName: (name: string) => void;
  setIntroDone: (done: boolean) => void;
  setLoggedIn: (loggedIn: boolean) => void;
  toggleTheme: () => void;
  addMessage: (message: Message) => void;
  clearMessages: () => void;
  setThinking: (thinking: boolean) => void;
  hydrate: () => void;
};

export const useNexaStore = create<NexaState>((set, get) => ({
  userName: "",
  introDone: false,
  isLoggedIn: false,
  darkMode: true,
  messages: [],
  isThinking: false,
  setUserName: (name) => {
    localStorage.setItem("nexa_user", name);
    set({ userName: name });
  },
  setIntroDone: (done) => set({ introDone: done }),
  setLoggedIn: (loggedIn) => set({ isLoggedIn: loggedIn }),
  toggleTheme: () => {
    const next = !get().darkMode;
    localStorage.setItem("nexa_theme", next ? "dark" : "light");
    set({ darkMode: next });
  },
  addMessage: (message) => {
    const messages = [...get().messages, message];
    localStorage.setItem("nexa_messages", JSON.stringify(messages));
    set({ messages });
  },
  clearMessages: () => {
    localStorage.removeItem("nexa_messages");
    set({ messages: [] });
  },
  setThinking: (thinking) => set({ isThinking: thinking }),
  hydrate: () => {
    const userName = localStorage.getItem("nexa_user") || "";
    const messages = JSON.parse(localStorage.getItem("nexa_messages") || "[]");
    const darkMode = (localStorage.getItem("nexa_theme") || "dark") === "dark";
    set({
      userName,
      messages,
      darkMode,
      isLoggedIn: !!userName,
      introDone: !!userName
    });
  }
}));
