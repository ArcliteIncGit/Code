"use client";

import { useRef, useEffect, useCallback } from "react";
import { ArrowUpRight } from "lucide-react";
import { useStore } from "@/lib/store";
import { streamChat } from "@/lib/api";
import { ChatMessage } from "@/components/app/chat-message";
import { ChatInput } from "@/components/app/chat-input";
import { ModelSelector } from "@/components/app/model-selector";
import { TierBadge } from "@/components/app/tier-badge";
import { FlameMark } from "@/components/brand/logo";
import { EmberGlow } from "@/components/brand/backgrounds";

const suggestions = [
  { title: "Check my balance", prompt: "What's my SOL balance?" },
  { title: "Swap tokens", prompt: "Swap 10 USDC to SOL" },
  { title: "View my NFTs", prompt: "Show my NFTs" },
  { title: "Market overview", prompt: "Top tokens by volume" },
];

export default function ChatPage() {
  const { chat, wallet, session, addMessage, updateLastAssistant, setStreaming } = useStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat.messages]);

  const handleSend = useCallback(
    async (content: string) => {
      if (!content.trim() || chat.isStreaming) return;

      const now = performance.timeOrigin + performance.now();
      addMessage({ id: crypto.randomUUID(), role: "user", content, timestamp: now });
      addMessage({ id: crypto.randomUUID(), role: "assistant", content: "", timestamp: now + 1 });
      setStreaming(true);

      let accumulated = "";
      try {
        await streamChat(
          session.jwt || "",
          content,
          chat.activeModel,
          (token) => {
            accumulated += token;
            updateLastAssistant(accumulated);
          },
          () => setStreaming(false)
        );
      } catch {
        updateLastAssistant("Sorry, I encountered an error. Please try again.");
        setStreaming(false);
      }
    },
    [chat.isStreaming, chat.activeModel, session.jwt, addMessage, updateLastAssistant, setStreaming]
  );

  const isEmpty = chat.messages.length === 0;

  return (
    <div className="flex h-full flex-col bg-surface">
      <header className="flex items-center justify-between border-b border-border px-4 py-3 md:px-6">
        <div className="flex items-center gap-2.5">
          <h1 className="text-sm font-semibold text-primary">SolChat</h1>
          <TierBadge tier={session.tier} />
        </div>
        <div className="flex items-center gap-3">
          <ModelSelector />
          <span className="hidden font-mono text-xs text-muted sm:block">
            {wallet.pubkey?.slice(0, 4)}&hellip;{wallet.pubkey?.slice(-4)}
          </span>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto px-4 py-6 md:px-6">
        {isEmpty ? (
          <div className="flex h-full items-center justify-center">
            <div className="relative w-full max-w-lg text-center">
              <EmberGlow className="left-1/2 top-0 h-40 w-72 -translate-x-1/2" />
              <div className="relative">
                <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-border bg-surface-card shadow-glow-sm">
                  <FlameMark className="size-8" />
                </div>
                <h2 className="mt-6 text-xl font-semibold text-primary">Ask anything about Solana</h2>
                <p className="mx-auto mt-2 max-w-sm text-sm text-secondary">
                  Check your portfolio, analyze tokens, execute swaps, and more &mdash; all with zero data
                  retention.
                </p>
                <div className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {suggestions.map((s) => (
                    <button
                      key={s.prompt}
                      onClick={() => handleSend(s.prompt)}
                      className="group flex items-center justify-between rounded-xl border border-border bg-surface-card p-3.5 text-left transition-all hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-glow"
                    >
                      <span>
                        <span className="block text-sm font-medium text-primary">{s.title}</span>
                        <span className="block text-xs text-muted">{s.prompt}</span>
                      </span>
                      <ArrowUpRight className="size-4 text-muted transition-colors group-hover:text-accent" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl space-y-5">
            {chat.messages.map((msg) => (
              <ChatMessage key={msg.id} role={msg.role} content={msg.content} />
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <ChatInput onSend={handleSend} disabled={chat.isStreaming} />
    </div>
  );
}
