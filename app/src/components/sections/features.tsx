'use client';

import React from 'react';
import { Container } from '../ui/container';
import { SectionHeading } from '../ui/section-heading';
import { Reveal } from '../ui/reveal';

const features = [
  {
    title: 'SolChat',
    description: 'Natural language chat interface that understands Solana — ask questions, get insights, and execute actions just by typing.',
    icon: 'M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z',
  },
  {
    title: 'SolMCP',
    description: 'Model Context Protocol for Solana — your AI reads wallet state, fetches prices, inspects contracts, and queries the ledger.',
    icon: 'M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z',
  },
  {
    title: 'Zero Retention',
    description: 'Prompts are processed in-memory and never logged to disk. We don\'t train on your data, sell it, or retain it. Period.',
    icon: 'M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z',
  },
  {
    title: 'Agent Mode',
    description: 'Autonomous agents that execute multi-step on-chain workflows — swap, stake, bridge, and manage portfolios on your behalf.',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
  },
  {
    title: '$ARCL Payments',
    description: 'Pay-as-you-go AI inference with the $ARCL token. No credit cards, no subscriptions — just stake and use.',
    icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  },
  {
    title: 'Blinks Integration',
    description: 'Turn any Solana action into a shareable Blink. Execute trades, claims, and mints directly from social feeds.',
    icon: 'M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1',
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24" aria-labelledby="features-heading">
      <Container>
        <SectionHeading
          eyebrow="Features"
          title="Everything you need to ship on Solana"
          description="Six core capabilities that make ArcLite the operating system for on-chain AI."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 100}>
              <div className="group rounded-xl border border-border/40 bg-card p-6 transition-colors hover:border-orange-500/30">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500/10">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-orange-500" aria-hidden="true">
                    <path d={feature.icon} />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
