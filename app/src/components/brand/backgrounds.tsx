import React from 'react';

export function GridBackground({ className }: { className?: string }) {
  return (
    <div
      className={`absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] ${className || ''}`}
      aria-hidden="true"
    />
  );
}

export function EmberGlow({ className }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 -z-10 select-none ${className || ''}`}
      aria-hidden="true"
    >
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-radial from-orange-500/10 via-transparent to-transparent blur-3xl" />
      <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-gradient-radial from-red-500/8 via-transparent to-transparent blur-3xl" />
      <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-gradient-radial from-amber-500/8 via-transparent to-transparent blur-3xl" />
    </div>
  );
}

export function FlareMesh({ className }: { className?: string }) {
  return (
    <svg
      className={`absolute inset-0 -z-10 h-full w-full opacity-[0.03] ${className || ''}`}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <pattern id="mesh-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M 30 0 L 60 30 L 30 60 L 0 30 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#mesh-pattern)" />
    </svg>
  );
}

export function NoiseOverlay({ className }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none fixed inset-0 -z-10 select-none opacity-[0.015] mix-blend-overlay ${className || ''}`}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '256px 256px',
      }}
      aria-hidden="true"
    />
  );
}
