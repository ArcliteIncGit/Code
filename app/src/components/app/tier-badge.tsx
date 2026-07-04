'use client';

import React from 'react';

const tierConfig = {
  free: { label: 'Free', className: 'bg-zinc-500/10 text-zinc-500 border-zinc-500/20' },
  bronze: { label: 'Bronze', className: 'bg-amber-700/10 text-amber-700 border-amber-700/20' },
  silver: { label: 'Silver', className: 'bg-slate-400/10 text-slate-400 border-slate-400/20' },
  gold: { label: 'Gold', className: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' },
  diamond: { label: 'Diamond', className: 'bg-cyan-400/10 text-cyan-400 border-cyan-400/20' },
};

type Tier = keyof typeof tierConfig;

interface TierBadgeProps {
  tier: Tier;
}

export function TierBadge({ tier }: TierBadgeProps) {
  const config = tierConfig[tier] || tierConfig.free;

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${config.className}`}
    >
      {config.label}
    </span>
  );
}
