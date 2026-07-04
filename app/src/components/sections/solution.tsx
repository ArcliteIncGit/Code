'use client';

import React from 'react';
import { Container } from '../ui/container';
import { SectionHeading } from '../ui/section-heading';
import { Reveal } from '../ui/reveal';

const comparisons = [
  { trait: 'Data Privacy', traditional: 'Logged & sold', arclite: 'Zero retention' },
  { trait: 'On-Chain Context', traditional: 'None', arclite: 'Full Solana RPC' },
  { trait: 'Execution', traditional: 'Read-only', arclite: 'Execute transactions' },
  { trait: 'Model Control', traditional: 'Closed-source', arclite: 'Open-weight' },
  { trait: 'Payment', traditional: 'Credit card', arclite: '$ARCL token' },
  { trait: 'Access Control', traditional: 'Censored', arclite: 'Permissionless' },
];

export function Solution() {
  return (
    <section className="relative py-24" aria-labelledby="solution-heading">
      <Container>
        <SectionHeading
          eyebrow="The Solution"
          title="ArcLite vs. traditional AI"
          description="Built for Solana from day one. No compromises."
        />
        <div className="mt-16 overflow-hidden rounded-xl border border-border/40">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/40 bg-muted/50">
                <th className="px-6 py-4 text-left font-medium text-foreground">Feature</th>
                <th className="px-6 py-4 text-left font-medium text-red-500">Traditional AI</th>
                <th className="px-6 py-4 text-left font-medium text-orange-500">ArcLite</th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((item) => (
                <tr key={item.trait} className="border-b border-border/40 last:border-0">
                  <td className="px-6 py-4 font-medium text-foreground">{item.trait}</td>
                  <td className="px-6 py-4 text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-red-500" aria-hidden="true"><path d="M6 18L18 6M6 6l12 12" /></svg>
                      {item.traditional}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-green-500" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
                      {item.arclite}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
