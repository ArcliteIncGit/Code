"use client";

import { useState } from "react";
import { Copy, Plus, Trash2, KeyRound } from "lucide-react";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { IconButton } from "@/components/ui/icon-button";
import { cn } from "@/lib/utils";

interface ApiKey {
  id: string;
  name: string;
  prefix: string;
  createdAt: string;
}

export default function SettingsPage() {
  const { wallet, session } = useStore();
  const [keys] = useState<ApiKey[]>([]);
  const [newKeyName, setNewKeyName] = useState("");
  const [autoInject, setAutoInject] = useState(true);

  return (
    <div className="h-full overflow-y-auto p-6 md:p-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <header>
          <h1 className="text-2xl font-bold tracking-tight text-primary">Settings</h1>
          <p className="mt-1 text-sm text-secondary">Manage your account and API access</p>
        </header>

        {/* Account */}
        <Card padding="lg" className="space-y-5">
          <h2 className="text-lg font-semibold text-primary">Account</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs text-muted">Wallet Address</p>
              <div className="flex items-center gap-2">
                <code className="truncate font-mono text-xs text-primary">{wallet.pubkey ?? "&mdash;"}</code>
                <IconButton
                  size="sm"
                  variant="ghost"
                  aria-label="Copy address"
                  onClick={() => wallet.pubkey && navigator.clipboard.writeText(wallet.pubkey)}
                >
                  <Copy />
                </IconButton>
              </div>
            </div>
            <div>
              <p className="mb-1.5 text-xs text-muted">Tier</p>
              <p className="text-sm capitalize text-primary">{session.tier}</p>
            </div>
          </div>
        </Card>

        {/* API Keys */}
        <Card padding="lg" className="space-y-5">
          <div>
            <h2 className="text-lg font-semibold text-primary">API Keys</h2>
            <p className="mt-1 text-sm text-secondary">Access ArcLite AI programmatically.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input
              placeholder="Key name (e.g., My Trading Bot)"
              value={newKeyName}
              onChange={(e) => setNewKeyName(e.target.value)}
              aria-label="API key name"
            />
            <Button disabled={!newKeyName.trim()} className="sm:w-auto">
              <Plus className="size-4" /> Create Key
            </Button>
          </div>

          {keys.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-10 text-center">
              <span className="flex size-11 items-center justify-center rounded-xl bg-surface-elevated text-muted">
                <KeyRound className="size-5" />
              </span>
              <p className="mt-3 text-sm font-medium text-primary">No API keys yet</p>
              <p className="mt-1 max-w-xs text-sm text-muted">
                Create a key to integrate ArcLite AI into your own apps and bots.
              </p>
            </div>
          ) : (
            <ul className="space-y-2">
              {keys.map((key) => (
                <li
                  key={key.id}
                  className="flex items-center justify-between rounded-lg border border-border p-3"
                >
                  <div>
                    <p className="text-sm text-primary">{key.name}</p>
                    <p className="font-mono text-xs text-muted">{key.prefix}&hellip;****</p>
                  </div>
                  <IconButton variant="danger" aria-label={`Delete key ${key.name}`}>
                    <Trash2 />
                  </IconButton>
                </li>
              ))}
            </ul>
          )}
        </Card>

        {/* Preferences */}
        <Card padding="lg" className="space-y-5">
          <h2 className="text-lg font-semibold text-primary">Preferences</h2>
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-primary">Auto-inject wallet context</p>
              <p className="text-xs text-muted">Include token balances and NFTs as AI context</p>
            </div>
            <button
              role="switch"
              aria-checked={autoInject}
              aria-label="Auto-inject wallet context"
              onClick={() => setAutoInject((v) => !v)}
              className={cn(
                "relative h-6 w-11 shrink-0 rounded-full transition-colors",
                autoInject ? "bg-accent" : "bg-surface-elevated"
              )}
            >
              <span
                className={cn(
                  "absolute top-0.5 size-5 rounded-full bg-white shadow-sm transition-transform",
                  autoInject ? "translate-x-[22px]" : "translate-x-0.5"
                )}
              />
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
}
