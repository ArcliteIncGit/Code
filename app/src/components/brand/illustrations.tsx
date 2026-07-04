import React from 'react';

interface IllustrationProps {
  className?: string;
}

export function EmptyState({ className }: IllustrationProps) {
  return (
    <svg
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="50" className="stroke-muted-foreground/20" strokeWidth="2" />
      <circle cx="60" cy="60" r="30" className="stroke-muted-foreground/10" strokeWidth="1.5" strokeDasharray="4 4" />
      <circle cx="60" cy="60" r="8" className="fill-muted-foreground/20" />
      <line x1="60" y1="10" x2="60" y2="30" className="stroke-muted-foreground/20" strokeWidth="1.5" />
      <line x1="60" y1="90" x2="60" y2="110" className="stroke-muted-foreground/20" strokeWidth="1.5" />
      <line x1="10" y1="60" x2="30" y2="60" className="stroke-muted-foreground/20" strokeWidth="1.5" />
      <line x1="90" y1="60" x2="110" y2="60" className="stroke-muted-foreground/20" strokeWidth="1.5" />
    </svg>
  );
}

export function SparkleIcon({ className }: IllustrationProps) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2L14.09 8.5L20 9.5L15.5 13.5L17 20L12 16.5L7 20L8.5 13.5L4 9.5L9.91 8.5L12 2Z"
        className="fill-orange-500"
      />
    </svg>
  );
}
