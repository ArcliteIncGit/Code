'use client';

import React from 'react';

const models = [
  { id: 'arclite-base', name: 'ArcLite Base', description: 'General Solana AI' },
  { id: 'arclite-agent', name: 'ArcLite Agent', description: 'Autonomous agent mode' },
];

export function ModelSelector() {
  return (
    <div className="relative">
      <select
        className="w-full appearance-none rounded-lg border border-border/40 bg-muted px-3 py-2 text-sm text-foreground focus:border-orange-500/50 focus:outline-none focus:ring-1 focus:ring-orange-500/30"
        defaultValue="arclite-base"
        aria-label="Select AI model"
      >
        {models.map((model) => (
          <option key={model.id} value={model.id}>
            {model.name} — {model.description}
          </option>
        ))}
      </select>
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        aria-hidden="true"
      >
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  );
}
