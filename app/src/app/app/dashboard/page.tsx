"use client";

import { MessageSquare, Zap, Coins, Clock, Copy, Activity } from "lucide-react";
import { useStore } from "@/lib/store";
import { TierBadge } from "@/components/app/tier-badge";
import { Stat } from "@/components/ui/stat";
import { Card } from "@/components/ui/card";
import { IconButton } from "@/components/ui/icon-button";

export default function DashboardPage() {
  const { session, wallet } = useStore();

  return (
    <div className="h-full overflow-y-auto p-6 md:p-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <header>
          <h1 className="text-2xl font-bold tracking-tight text-primary">Dashboard</h1>
          <p className="mt-1 text-sm text-secondary">Your usage and account overview</p>
        </header>

        {/* Wallet summary */}
        <Card variant="elevated" padding="md" className="flex items-center gap-4">
          <div className="flex size-11 items-center justify-center rounded-xl bg-accent/15 text-sm font-bold uppercase text-accent">
            {wallet.pubkey?.slice(0, 2)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-muted">Connected wallet</p>
            <p className="truncate font-mono text-sm text-primary">{wallet.pubkey ?? "&mdash;"}</p>
          </div>
          <IconButton
            label="Copy wallet address"
            variant="subtle"
            onClick={() => wallet.pubkey && navigator.clipboard.writeText(wallet.pubkey)}
          >
            <Copy />
          </IconButton>
          <TierBadge tier={session.tier} />
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Stat icon={MessageSquare} label="Queries Today" value={String(session.queriesRemaining)} hint="Remaining on your tier" />
          <Stat icon={Coins} label="SOL Balance" value={wallet.balance.toFixed(2)} accent="success" />
          <Stat
            icon={Zap}
            label="Tier"
            value={session.tier.charAt(0).toUpperCase() + session.tier.slice(1)}
          />
          <Stat icon={Clock} label="Avg Latency" value="&lt;800ms" hint="Last 24 hours" />
        </div>

        {/* Recent activity */}
        <Card padding="lg">
          <h2 className="text-lg font-semibold text-primary">Recent Activity</h2>
          <div className="mt-6 flex flex-col items-center justify-center py-10 text-center">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-surface-elevated text-muted">
              <Activity className="size-5" />
            </span>
            <p className="mt-4 text-sm font-medium text-primary">No activity yet</p>
            <p className="mt-1 max-w-xs text-sm text-muted">
              Start a conversation in SolChat and your queries and transactions will appear here.
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}
