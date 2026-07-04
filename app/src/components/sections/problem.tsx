'use client';

import React from 'react';
import { Container } from '../ui/container';
import { SectionHeading } from '../ui/section-heading';
import { Reveal } from '../ui/reveal';

const problems = [
  {
    title: 'Your data is harvested',
    description: 'Most AI platforms log, analyze, and sell your prompts. Your conversations become their training data — without consent or compensation.',
    icon: 'M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z',
  },
  {
    title: 'Centralized gatekeepers',
    description: 'AI providers control access, censor outputs, and can shut down at any time. You don\'t own the model — you\'re renting it.',
    icon: 'M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636',
  },
  {
    title: 'Disconnected from crypto',
    description: 'General AI can\'t read your wallet, execute transactions, or understand on-chain state. It\'s a chatbot with no crypto context.',
    icon: 'M3 3l8.735 8.735m0 0a.374.374 0 11.53.53m-.53-.53l.53.53m0 0L21 21M14.652 9.348a3.75 3.75 0 010 5.304m2.122-7.425a7.5 7.5 0 010 10.607m-4.243-2.121a3.75 3.75 0 01-5.304 0',
  },
];

export function Problem() {
  return (
    <section className="relative py-24" aria-labelledby="problem-heading">
      <Container>
        <SectionHeading
          eyebrow="The Problem"
          title="AI is broken for crypto"
          description="Current AI platforms weren\'t built for the decentralized world. They compromise your privacy, control, and context."
        />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {problems.map((item, i) => (
            <Reveal key={item.title} delay={i * 100}>
              <div className="rounded-xl border border-border/40 bg-card p-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-red-500/10">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-red-500" aria-hidden="true">
                    <path d={item.icon} />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
