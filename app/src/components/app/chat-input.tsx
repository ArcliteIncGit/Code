'use client';

import React from 'react';
import { Button } from '../ui/button';

export function ChatInput() {
  return (
    <div className="border-t border-border/40 bg-background p-4">
      <div className="mx-auto flex max-w-3xl items-end gap-3">
        <textarea
          rows={1}
          placeholder="Ask anything about Solana..."
          className="min-h-[44px] flex-1 resize-none rounded-xl border border-border/40 bg-muted px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-orange-500/50 focus:outline-none focus:ring-1 focus:ring-orange-500/30"
          onInput={(e) => {
            const el = e.currentTarget;
            el.style.height = 'auto';
            el.style.height = Math.min(el.scrollHeight, 160) + 'px';
          }}
        />
        <Button className="h-[44px] shrink-0">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
          <span className="sr-only">Send</span>
        </Button>
      </div>
      <p className="mx-auto mt-2 max-w-3xl text-center text-[11px] text-muted-foreground">
        ArcLite processes prompts in-memory and never stores them.
      </p>
    </div>
  );
}
