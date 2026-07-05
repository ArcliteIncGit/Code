import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "ArcLite Docs",
    template: "%s | ArcLite Docs",
  },
  description:
    "Documentation for ArcLite wallet authentication, Solana AI workflows, API usage, staking, privacy, and production status.",
  metadataBase: new URL("https://docs.arclite.ink"),
  alternates: {
    canonical: "https://docs.arclite.ink",
  },
  openGraph: {
    type: "website",
    url: "https://docs.arclite.ink",
    siteName: "ArcLite Docs",
    title: "ArcLite Docs",
    description:
      "Build and operate with ArcLite's Solana-native AI assistant platform.",
    images: [{ url: "https://arclite.ink/og-image.svg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ArcLite Docs",
    description:
      "Build and operate with ArcLite's Solana-native AI assistant platform.",
    images: ["https://arclite.ink/og-image.svg"],
  },
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
