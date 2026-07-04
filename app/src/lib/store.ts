import { create } from "zustand";

export type Tier = "free" | "bronze" | "silver" | "gold" | "diamond";
export type Model = "mixtral-7b" | "llama3-70b" | "dolphin-r2" | "qwen2.5-72b";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: number;
  transaction?: TransactionProposal;
}

export interface TransactionProposal {
  type: "swap" | "send" | "stake";
  fromToken?: string;
  toToken?: string;
  amount?: string;
  estimatedOutput?: string;
  fee?: string;
  status: "pending" | "approved" | "rejected" | "confirmed";
}

interface WalletState {
  connected: boolean;
  pubkey: string | null;
  balance: number;
  tokens: Array<{ mint: string; symbol: string; balance: number; usdValue: number }>;
}

interface SessionState {
  jwt: string | null;
  tier: Tier;
  queriesRemaining: number;
  expiresAt: number | null;
}

interface ChatState {
  messages: ChatMessage[];
  isStreaming: boolean;
  activeModel: Model;
}

interface AppStore {
  wallet: WalletState;
  session: SessionState;
  chat: ChatState;
  setWallet: (wallet: Partial<WalletState>) => void;
  setSession: (session: Partial<SessionState>) => void;
  addMessage: (msg: ChatMessage) => void;
  updateLastAssistant: (content: string) => void;
  setStreaming: (v: boolean) => void;
  setModel: (m: Model) => void;
  clearChat: () => void;
  disconnect: () => void;
}

export const useStore = create<AppStore>((set) => ({
  wallet: { connected: false, pubkey: null, balance: 0, tokens: [] },
  session: { jwt: null, tier: "free", queriesRemaining: 10, expiresAt: null },
  chat: { messages: [], isStreaming: false, activeModel: "mixtral-7b" },

  setWallet: (w) => set((s) => ({ wallet: { ...s.wallet, ...w } })),
  setSession: (ses) => set((s) => ({ session: { ...s.session, ...ses } })),

  addMessage: (msg) =>
    set((s) => ({ chat: { ...s.chat, messages: [...s.chat.messages, msg] } })),

  updateLastAssistant: (content) =>
    set((s) => {
      const msgs = [...s.chat.messages];
      const last = msgs[msgs.length - 1];
      if (last?.role === "assistant") {
        msgs[msgs.length - 1] = { ...last, content };
      }
      return { chat: { ...s.chat, messages: msgs } };
    }),

  setStreaming: (v) => set((s) => ({ chat: { ...s.chat, isStreaming: v } })),
  setModel: (m) => set((s) => ({ chat: { ...s.chat, activeModel: m } })),
  clearChat: () => set((s) => ({ chat: { ...s.chat, messages: [] } })),

  disconnect: () =>
    set({
      wallet: { connected: false, pubkey: null, balance: 0, tokens: [] },
      session: { jwt: null, tier: "free", queriesRemaining: 10, expiresAt: null },
      chat: { messages: [], isStreaming: false, activeModel: "mixtral-7b" },
    }),
}));
