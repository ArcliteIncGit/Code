'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatProps {
  value: string;
  label: string;
  className?: string;
  icon?: LucideIcon;
  hint?: string;
  accent?: 'default' | 'success';
}

export function Stat({ value, label, className = '', icon: Icon, hint, accent = 'default' }: StatProps) {
  const valueColor = accent === 'success' ? 'text-emerald-400' : 'text-foreground';
  return (
    <div className={`rounded-xl border border-border/40 bg-card p-6 ${className}`}>
      {Icon && (
        <div className="mb-3 flex items-center justify-center">
          <div className="flex size-10 items-center justify-center rounded-xl bg-accent/10">
            <Icon className="size-5 text-accent" />
          </div>
        </div>
      )}
      <div className={`text-center`}>
        <div className={`text-3xl font-bold ${valueColor}`}>{value}</div>
        <div className="mt-1 text-sm text-muted-foreground">{label}</div>
        {hint && <div className="mt-0.5 text-[11px] text-muted-foreground/60">{hint}</div>}
      </div>
    </div>
  );
}
