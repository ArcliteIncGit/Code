'use client';

import React from 'react';
import Link from 'next/link';
import { useWallet } from '@solana/wallet-adapter-react';
import { FlameMark } from '../brand/logo';
import { Button } from '../ui/button';
import { TierBadge } from './tier-badge';
import { useStore } from '@/lib/store';

const navItems = [
  { label: 'Chat', href: '/app', icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z' },
  { label: 'Dashboard', href: '/app/dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
  { label: 'Staking', href: '/app/staking', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' },
  { label: 'Settings', href: '/app/settings', icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.066 2.573c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.573 1.066c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.066-2.573c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z M15 12a3 3 0 11-6 0 3 3 0 016 0z' },
];

export function Sidebar() {
  const { disconnect: disconnectWallet } = useWallet();
  const { wallet, session, disconnect } = useStore();

  async function handleDisconnect() {
    await disconnectWallet();
    disconnect();
  }

  return (
    <aside className="flex h-full w-64 flex-col border-r border-border/40 bg-background">
      <div className="flex items-center gap-2 border-b border-border/40 px-6 py-4">
        <Link href="/" aria-label="ArcLite home">
          <FlameMark size={28} />
        </Link>
        <Link href="/" className="text-lg font-bold" aria-label="ArcLite home">
          ArcLite
        </Link>
      </div>
      <nav className="flex-1 space-y-1 px-3 py-4" aria-label="App navigation">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={item.icon} />
            </svg>
            {item.label}
          </Link>
        ))}
      </nav>
      <div className="border-t border-border/40 p-4">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs text-muted-foreground">Wallet</span>
          <TierBadge tier={session.tier} />
        </div>
        <div className="rounded-lg bg-muted px-3 py-2 text-xs text-muted-foreground">
          {wallet.pubkey ? `${wallet.pubkey.slice(0, 4)}...${wallet.pubkey.slice(-4)}` : 'Not connected'}
        </div>
        <Button variant="ghost" size="sm" className="mt-3 w-full" onClick={handleDisconnect}>
          Disconnect
        </Button>
      </div>
    </aside>
  );
}
