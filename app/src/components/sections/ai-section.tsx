'use client';

import React from 'react';
import { Container } from '../ui/container';
import { SectionHeading } from '../ui/section-heading';
import { Reveal } from '../ui/reveal';
import { Stat } from '../ui/stat';

const stats = [
  { value: 'REST', label: 'API surface' },
  { value: 'JWT', label: 'Auth model' },
  { value: 'RPC', label: 'Solana context' },
  { value: 'CORS', label: 'Origin controls' },
];

const models = [
  {
    name: 'ArcLite Base',
    description: 'Default assistant mode for Solana-specific tasks, wallet context, and API-backed workflows.',
    badge: 'Default',
  },
  {
    name: 'ArcLite Agent',
    description: 'Agent-oriented workflow mode for multi-step Solana research and transaction preparation.',
    badge: 'Preview',
  },
  {
    name: 'BYOM (Bring Your Own Model)',
    description: 'Enterprise customers can deploy custom models on ArcLite infrastructure with full data isolation.',
    badge: 'Enterprise',
  },
];

export function AISection() {
  return (
    <section className="relative py-24" aria-labelledby="ai-heading">
      <Container>
        <SectionHeading
          eyebrow="AI Models"
          title="Open-weight intelligence for Solana"
          description="ArcLite connects wallet-authenticated sessions to Solana-aware AI workflows and server-side integrations."
        />
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 100}>
              <Stat value={stat.value} label={stat.label} />
            </Reveal>
          ))}
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {models.map((model, i) => (
            <Reveal key={model.name} delay={i * 150}>
              <div className="rounded-xl border border-border/40 bg-card p-6">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-foreground">{model.name}</h3>
                  <span className="rounded-full bg-orange-500/10 px-2.5 py-0.5 text-xs font-medium text-orange-500">
                    {model.badge}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{model.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
