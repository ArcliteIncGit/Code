import React from 'react';
import Link from 'next/link';

export function FlameMark({ className, size = 32 }: { className?: string; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 2C12 8 8 12 8 17.33C8 21.75 11.58 25.33 16 25.33C20.42 25.33 24 21.75 24 17.33C24 12 20 8 16 2Z"
        fill="url(#flame-gradient)"
      />
      <path
        d="M16 10C14 13.33 12 15.33 12 18C12 20.21 13.79 22 16 22C18.21 22 20 20.21 20 18C20 15.33 18 13.33 16 10Z"
        fill="currentColor"
        className="text-amber-200"
      />
      <defs>
        <linearGradient id="flame-gradient" x1="16" y1="2" x2="16" y2="25.33" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F97316" />
          <stop offset="1" stopColor="#DC2626" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Logo({ className, showWordmark = true }: { className?: string; showWordmark?: boolean }) {
  return (
    <Link href="/" className={`flex items-center gap-2 ${className || ''}`} aria-label="ArcLite home">
      <FlameMark size={32} />
      {showWordmark && (
        <span className="text-xl font-bold tracking-tight">
          ArcLite.
        </span>
      )}
    </Link>
  );
}
