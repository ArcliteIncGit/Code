'use client';

import React from 'react';

interface TransactionCardProps {
  type: 'swap' | 'stake' | 'transfer' | 'mint';
  status: 'pending' | 'confirmed' | 'failed';
  amount?: string;
  token?: string;
  signature?: string;
  timestamp?: string;
}

const typeLabels: Record<string, string> = {
  swap: 'Swap',
  stake: 'Stake',
  transfer: 'Transfer',
  mint: 'Mint',
};

const statusConfig = {
  pending: { label: 'Pending', className: 'bg-yellow-500/10 text-yellow-500' },
  confirmed: { label: 'Confirmed', className: 'bg-green-500/10 text-green-500' },
  failed: { label: 'Failed', className: 'bg-red-500/10 text-red-500' },
};

export function TransactionCard({ type, status, amount, token, signature, timestamp }: TransactionCardProps) {
  const statusStyle = statusConfig[status];

  return (
    <div className="rounded-xl border border-border/40 bg-card p-4 transition-colors hover:border-orange-500/30">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-orange-500" aria-hidden="true">
              {type === 'swap' && <path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4" />}
              {type === 'stake' && <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />}
              {type === 'transfer' && <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />}
              {type === 'mint' && <path d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />}
            </svg>
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">{typeLabels[type]}</p>
            {amount && token && (
              <p className="text-xs text-muted-foreground">{amount} {token}</p>
            )}
          </div>
        </div>
        <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium ${statusStyle.className}`}>
          {statusStyle.label}
        </span>
      </div>
      {signature && (
        <p className="mt-2 truncate text-[11px] text-muted-foreground">
          Tx: {signature}
        </p>
      )}
      {timestamp && (
        <p className="mt-0.5 text-[11px] text-muted-foreground">{timestamp}</p>
      )}
    </div>
  );
}
