'use client';

import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  ariaLabel?: string;
  className?: string;
}

export function Section({ children, id, ariaLabel, className = '' }: SectionProps) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={`relative py-24 ${className}`}
    >
      {children}
    </section>
  );
}
