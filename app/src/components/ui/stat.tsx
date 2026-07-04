'use client';

import React from 'react';

interface StatProps {
  value: string;
  label: string;
  className?: string;
}

export function Stat({ value, label, className = '' }: StatProps) {
  return (
    <div className={`rounded-xl border border-border/40 bg-card p-6 text-center ${className}`}>
      <div className="text-3xl font-bold text-foreground">{value}</div>
      <div className="mt-1 text-sm text-muted-foreground">{label}</div>
    </div>
  );
}
