'use client';

import React from 'react';
import { Container } from '../ui/container';
import { SectionHeading } from '../ui/section-heading';
import { Reveal } from '../ui/reveal';
import { Stat } from '../ui/stat';

const stats = [
  { value: '7B', label: 'Parameter count' },
  { value: '128K', label: 'Context window' },
  { value: '<800ms', label: 'Avg inference time' },
  { value: '10+', label: 'Supported protocols' },
];

const models = [
  {
    name: 'ArcLite Base',
    description: 'Fine-tuned open-weight model for Solana-specific tasks — reads RPC, interprets instructions, executes transactions.',
    badge: 'Default',
  },
  {
    name: 'ArcLite Agent',
    description: 'Autonomous agent variant that plans and executes multi-step on-chain workflows with wallet integration.',
    badge: 'Coming Soon',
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
          description="Our models run on open-weight architectures with Solana-specific fine-tuning. No black boxes, no hidden data collection."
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
