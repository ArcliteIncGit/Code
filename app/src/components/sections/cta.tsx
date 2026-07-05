'use client';

import React from 'react';
import { Container } from '../ui/container';
import { Button } from '../ui/button';
import { EmberGlow } from '../brand/backgrounds';

export function CTA() {
  return (
    <section className="relative overflow-hidden py-24" aria-labelledby="cta-heading">
      <EmberGlow />
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="cta-heading" className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Ready to own your AI?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Connect your wallet and use ArcLite as a focused workspace for Solana research, chat, and
            on-chain context.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button as="a" href="https://app.arclite.ink" target="_blank" rel="noopener noreferrer" size="lg">
              Launch App
            </Button>
            <Button as="a" href="https://docs.arclite.ink" target="_blank" rel="noopener noreferrer" variant="secondary" size="lg">
              View Docs
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
