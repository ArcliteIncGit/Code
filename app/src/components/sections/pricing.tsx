'use client';

import React from 'react';
import { Container } from '../ui/container';
import { SectionHeading } from '../ui/section-heading';
import { Button } from '../ui/button';
import { Reveal } from '../ui/reveal';

const tiers = [
  {
    name: 'Free',
    price: '$0',
    description: 'Get started with basic AI assistance on Solana.',
    href: 'https://app.arclite.ink',
    features: [
      '50 AI queries per day',
      'Basic SolChat access',
      'Read-only on-chain queries',
      'Community support',
    ],
    cta: 'Get Started Free',
  },
  {
    name: 'Pro',
    price: 'Stake $ARCL',
    description: 'Unlock full power for power users and developers.',
    href: 'https://app.arclite.ink/stake',
    featured: true,
    features: [
      'Unlimited AI queries',
      'Agent Mode & SolMCP',
      'On-chain execution',
      'Priority inference',
      'Priority support',
    ],
    cta: 'Stake Now',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'Dedicated infrastructure for teams and protocols.',
    href: 'mailto:enterprise@arclite.ink',
    features: [
      'Private inference endpoints',
      'Custom model fine-tuning',
      'Dedicated agent infrastructure',
      'SLA guarantees',
      'Premium support',
    ],
    cta: 'Contact Sales',
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24" aria-labelledby="pricing-heading">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title="AI that scales with you"
          description="From free queries to enterprise-grade infrastructure — powered by $ARCL."
        />
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {tiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 150}>
              <div
                className={`relative flex flex-col rounded-2xl border p-8 ${
                  tier.featured
                    ? 'border-orange-500/50 bg-gradient-to-b from-orange-500/5 to-transparent shadow-xl shadow-orange-500/10'
                    : 'border-border/40 bg-card'
                }`}
              >
                {tier.featured && (
                  <div className="absolute -inset-px rounded-2xl border-2 border-orange-500/20 opacity-50 blur-sm" aria-hidden="true" />
                )}
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{tier.name}</h3>
                  <div className="mt-4">
                    <span className="text-3xl font-bold text-foreground">{tier.price}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{tier.description}</p>
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 shrink-0 text-orange-500" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  as="a"
                  href={tier.href}
                  variant={tier.featured ? 'primary' : 'secondary'}
                  className="mt-8"
                  {...(tier.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {tier.cta}
                </Button>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
