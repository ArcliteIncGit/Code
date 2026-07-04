'use client';

import React from 'react';
import { Button } from '../ui/button';
import { FlameMark } from '../brand/logo';

const wallets = [
  { name: 'Phantom', icon: 'data:image/svg+xml,...' },
  { name: 'Solflare', icon: 'data:image/svg+xml,...' },
  { name: 'Backpack', icon: 'data:image/svg+xml,...' },
];

export function WalletConnect() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm rounded-2xl border border-border/40 bg-card p-8 text-center shadow-lg">
        <div className="mb-6 flex justify-center">
          <FlameMark size={48} />
        </div>
        <h1 className="mb-2 text-2xl font-bold text-foreground">Connect your wallet</h1>
        <p className="mb-8 text-sm text-muted-foreground">
          Supports Phantom, Solflare, and Backpack
        </p>
        <div className="space-y-3">
          {wallets.map((wallet) => (
            <Button key={wallet.name} variant="secondary" className="w-full justify-start gap-3">
              <div className="h-6 w-6 rounded-full bg-muted" />
              {wallet.name}
            </Button>
          ))}
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          By connecting, you agree to our Terms of Service.
        </p>
      </div>
    </div>
  );
}
