'use client';

import React from 'react';

type BadgeVariant = 'accent' | 'success' | 'warning' | 'danger' | 'neutral';
type BadgeSize = 'sm' | 'md' | 'lg';

interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  accent: 'bg-orange-500/15 text-orange-500 border-orange-500/25',
  success: 'bg-green-500/15 text-green-500 border-green-500/25',
  warning: 'bg-yellow-500/15 text-yellow-500 border-yellow-500/25',
  danger: 'bg-red-500/15 text-red-500 border-red-500/25',
  neutral: 'bg-muted text-muted-foreground border-border/40',
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-2.5 py-0.5 text-xs',
  lg: 'px-3 py-1 text-sm',
};

export function Badge({ variant = 'neutral', size = 'md', children, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
    >
      {children}
    </span>
  );
}
