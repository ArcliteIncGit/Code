'use client';

import React from 'react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Container } from '../ui/container';
import { EmberGlow } from '../brand/backgrounds';

const trustItems = [
  { label: 'Zero Data Retention', value: '0%' },
  { label: 'Inference Speed', value: '<800ms' },
  { label: 'Model Type', value: 'Open-Weight' },
];

function ChatMockup() {
  return (
    <div className="mx-auto mt-12 w-full max-w-lg overflow-hidden rounded-xl border border-border/40 bg-card shadow-xl">
      <div className="flex items-center gap-2 border-b border-border/40 px-4 py-3">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/70" />
          <div className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
        </div>
        <span className="ml-2 text-xs text-muted-foreground">SolChat — connected to 7xK…3mP</span>
      </div>
      <div className="space-y-3 p-4">
        <div className="flex justify-start">
          <div className="rounded-lg bg-muted px-3 py-2 text-sm">Show me the latest SOL pairs</div>
        </div>
        <div className="flex justify-end">
          <div className="rounded-lg bg-orange-500/20 px-3 py-2 text-sm text-orange-500">
            <p className="font-medium">Live Pairs</p>
            <p>SOL/USDC · 0.03%</p>
            <p>JUP/SOL · 0.12%</p>
            <p>WIF/SOL · 0.08%</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-32" aria-labelledby="hero-heading">
      <EmberGlow />
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 flex justify-center">
            <Badge variant="accent" size="lg">
              Now live on Solana Mainnet
            </Badge>
          </div>
          <h1
            id="hero-heading"
            className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <span className="bg-gradient-to-r from-orange-500 via-amber-400 to-red-500 bg-clip-text text-transparent">
              The AI that lives on Solana
            </span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
            Your privacy-first, on-chain AI assistant. Execute smart contracts, analyze protocols, and
            interact with Solana — all in natural language.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button as="a" href="https://app.arclite.ink" target="_blank" rel="noopener noreferrer" size="lg">
              Launch App
            </Button>
            <Button as="a" href="https://docs.arclite.ink" target="_blank" rel="noopener noreferrer" variant="secondary" size="lg">
              View Docs
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6">
            {trustItems.map((item) => (
              <div key={item.label} className="text-center">
                <div className="text-sm font-semibold text-foreground">{item.value}</div>
                <div className="text-xs text-muted-foreground">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
        <ChatMockup />
      </Container>
    </section>
  );
}
