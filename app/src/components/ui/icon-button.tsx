'use client';

import React from 'react';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  children: React.ReactNode;
  variant?: 'default' | 'subtle' | 'ghost' | 'danger';
  size?: 'sm' | 'md';
}

const variantStyles: Record<string, string> = {
  default: 'text-muted-foreground hover:bg-accent hover:text-foreground focus:outline-none focus:ring-2 focus:ring-orange-500/30',
  subtle: 'text-muted-foreground hover:text-foreground',
  ghost: 'text-muted-foreground hover:text-foreground',
  danger: 'text-red-400 hover:text-red-300 hover:bg-red-500/10',
};

const sizeStyles: Record<string, string> = {
  sm: 'p-1',
  md: 'p-2',
};

export function IconButton({ label, variant = 'default', size = 'md', children, className = '', ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center rounded-lg transition-colors ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      aria-label={label}
      {...props}
    >
      {children}
    </button>
  );
}
