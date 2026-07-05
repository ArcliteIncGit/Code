"use client";

import { useStore } from "@/lib/store";
import { Sidebar } from "@/components/app/sidebar";
import { WalletConnect } from "@/components/app/wallet-connect";

export function ProtectedAppShell({ children }: { children: React.ReactNode }) {
  const { session } = useStore();

  if (!session.jwt) {
    return <WalletConnect />;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-surface">
      <Sidebar />
      <main id="main-content" className="flex-1 overflow-hidden">
        {children}
      </main>
    </div>
  );
}
