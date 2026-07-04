import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Providers } from "./providers";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ArcLite — Privacy-First AI on Solana",
  description:
    "The AI assistant that lives on Solana. Zero data retention, sub-800ms inference, and native on-chain execution. Connect your wallet and ask anything.",
  keywords: [
    "Solana AI",
    "privacy AI",
    "blockchain AI",
    "DeFi assistant",
    "ArcLite",
    "open-weight AI",
    "crypto AI",
    "on-chain AI",
  ],
  authors: [{ name: "ArcLite" }],
  metadataBase: new URL("https://arclite.ink"),
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://arclite.ink",
    siteName: "ArcLite",
    title: "ArcLite — Privacy-First AI on Solana",
    description:
      "Zero data retention, sub-800ms inference, and native on-chain execution. The AI that lives on Solana.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "ArcLite — Privacy-First AI on Solana",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@arcliteink",
    creator: "@arcliteink",
    title: "ArcLite — Privacy-First AI on Solana",
    description:
      "Zero data retention, sub-800ms inference, and native on-chain execution.",
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBFAF8" },
    { media: "(prefers-color-scheme: dark)", color: "#09090B" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "ArcLite",
              applicationCategory: "FinanceApplication",
              operatingSystem: "Web",
              description:
                "Privacy-first AI assistant built on Solana. Zero data retention, open-weight models, and native on-chain execution.",
              url: "https://arclite.ink",
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "USD",
              },
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-accent-contrast"
        >
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
