"use client";

import { ThemeProvider } from "@/lib/theme";
import { SolanaWalletProvider } from "@/lib/wallet-provider";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <SolanaWalletProvider>{children}</SolanaWalletProvider>
    </ThemeProvider>
  );
}
