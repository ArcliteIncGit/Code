import type { Metadata } from "next";
import { ProtectedAppShell } from "@/components/app/protected-app-shell";

export const metadata: Metadata = {
  title: "ArcLite App",
  description: "Wallet-authenticated ArcLite workspace for Solana AI workflows.",
  alternates: {
    canonical: "https://app.arclite.ink",
  },
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <ProtectedAppShell>{children}</ProtectedAppShell>;
}
