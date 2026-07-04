"use client";

import { useState } from "react";
import { Coins, Lock, TrendingUp } from "lucide-react";
import { useStore, type Tier } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Stat } from "@/components/ui/stat";
import { TierBadge } from "@/components/app/tier-badge";
import { cn } from "@/lib/utils";

const tiers: { tier: Tier; min: number; queries: string; apy: string }[] = [
  { tier: "free", min: 0, queries: "10/day", apy: "0%" },
  { tier: "bronze", min: 100, queries: "100/day", apy: "5%" },
  { tier: "silver", min: 1000, queries: "1,000/day", apy: "8%" },
  { tier: "gold", min: 10000, queries: "Unlimited", apy: "12%" },
  { tier: "diamond", min: 100000, queries: "Unlimited", apy: "18%" },
];

export default function StakingPage() {
  const { session } = useStore();
  const [amount, setAmount] = useState("");

  return (
    <div className="h-full overflow-y-auto p-6 md:p-8">
      <div className="mx-auto max-w-4xl space-y-8">
        <header>
          <h1 className="text-2xl font-bold tracking-tight text-primary">Staking</h1>
          <p className="mt-1 text-sm text-secondary">
            Stake $ARCL to unlock premium features and earn rewards
          </p>
        </header>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Stat icon={Coins} label="$ARCL Staked" value="0.00" />
          <Stat icon={TrendingUp} label="Rewards Earned" value="0.00" accent="success" />
          <Stat icon={Lock} label="Current Tier" value={session.tier.charAt(0).toUpperCase() + session.tier.slice(1)} />
        </div>

        {/* Stake form */}
        <Card padding="lg">
          <h2 className="text-lg font-semibold text-primary">Stake $ARCL</h2>
          <p className="mt-1 text-sm text-secondary">Unstake anytime. Rewards accrue continuously.</p>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Input
              type="number"
              inputMode="decimal"
              min="0"
              placeholder="Amount to stake"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              aria-label="Amount to stake"
            />
            <Button className="sm:w-32" disabled={!amount || Number(amount) <= 0}>
              Stake
            </Button>
          </div>
        </Card>

        {/* Tier benefits table */}
        <Card padding="none" className="overflow-hidden">
          <div className="border-b border-border p-6">
            <h2 className="text-lg font-semibold text-primary">Tier Benefits</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted">
                  <th scope="col" className="px-6 py-3 font-medium">Tier</th>
                  <th scope="col" className="px-6 py-3 font-medium">Min Stake</th>
                  <th scope="col" className="px-6 py-3 font-medium">Daily Queries</th>
                  <th scope="col" className="px-6 py-3 text-right font-medium">APY</th>
                </tr>
              </thead>
              <tbody>
                {tiers.map((t) => {
                  const active = t.tier === session.tier;
                  return (
                    <tr
                      key={t.tier}
                      className={cn(
                        "border-b border-border last:border-0 transition-colors",
                        active ? "bg-accent/[0.06]" : "hover:bg-surface-hover"
                      )}
                    >
                      <td className="px-6 py-3.5">
                        <span className="flex items-center gap-2">
                          <TierBadge tier={t.tier} />
                          {active && <span className="text-[10px] font-medium text-accent">&middot; You</span>}
                        </span>
                      </td>
                      <td className="px-6 py-3.5 font-mono text-primary">{t.min.toLocaleString()} $ARCL</td>
                      <td className="px-6 py-3.5 text-secondary">{t.queries}</td>
                      <td className="px-6 py-3.5 text-right font-medium text-accent">{t.apy}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
