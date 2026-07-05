import Link from "next/link";
import { ArrowRight, BookOpen, KeyRound, Lock, Radio, Server, Shield, Wallet } from "lucide-react";
import { Logo } from "@/components/brand/logo";

const sections = [
  {
    id: "getting-started",
    title: "Getting started",
    icon: BookOpen,
    body: "Connect a Solana wallet, sign a challenge, and open the ArcLite workspace. The app uses wallet ownership for authentication and does not require a password account.",
    items: ["Open app.arclite.ink", "Connect Phantom, Solflare, or Backpack", "Sign the login challenge", "Start a SolChat session"],
  },
  {
    id: "wallet-auth",
    title: "Wallet authentication",
    icon: Wallet,
    body: "ArcLite issues a short-lived challenge, verifies the signed message, and returns a JWT for authenticated API calls.",
    items: ["GET /v1/auth/challenge", "POST /v1/auth/verify", "Authorization: Bearer <token>", "Protected routes reject missing or invalid tokens"],
  },
  {
    id: "api",
    title: "API reference",
    icon: Server,
    body: "The production API is deployed separately from the web client. Client applications should use the configured HTTPS API origin, never localhost.",
    items: ["GET /health", "GET /v1/status", "POST /v1/chat/completions", "GET /v1/wallet/balance?pubkey=<address>"],
  },
  {
    id: "staking",
    title: "Staking and access tiers",
    icon: KeyRound,
    body: "Staking routes expose account and tier state used by the app interface. Token economics and production balances remain controlled by the backend and Solana integrations.",
    items: ["GET /v1/staking/balance", "POST /v1/staking/stake", "POST /v1/staking/withdraw", "Tier state is returned with authenticated profile data"],
  },
  {
    id: "privacy-security",
    title: "Privacy and security",
    icon: Shield,
    body: "ArcLite is designed around wallet-authenticated access, limited CORS origins, structured errors, and server-side handling of secret keys.",
    items: ["No client-side secrets", "Production-only CORS allowlist", "Structured API errors", "Private app routes are noindexed"],
  },
  {
    id: "production-status",
    title: "Production status",
    icon: Radio,
    body: "Use the public health endpoint for uptime checks and the authenticated app for user workflows. Deployment providers should be connected to the main production branch.",
    items: ["Website: arclite.ink", "Docs: docs.arclite.ink", "App: app.arclite.ink", "API: Render service with /health"],
  },
];

export default function DocsPage() {
  return (
    <main className="min-h-screen bg-surface text-primary">
      <header className="border-b border-border/60 bg-background/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Logo />
          <nav className="flex items-center gap-4 text-sm text-secondary" aria-label="Docs navigation">
            <Link href="https://arclite.ink" className="hover:text-primary">
              Website
            </Link>
            <Link href="https://app.arclite.ink" className="hover:text-primary">
              App
            </Link>
          </nav>
        </div>
      </header>

      <section className="border-b border-border/60">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">Documentation</p>
            <h1 className="mt-4 text-4xl font-bold tracking-tight text-primary sm:text-5xl">
              Operate ArcLite with confidence.
            </h1>
            <p className="mt-5 text-base leading-7 text-secondary sm:text-lg">
              Production notes for teams using ArcLite as a wallet-authenticated AI assistant on Solana.
              This documentation covers the app, API, authentication model, staking surfaces, and operational checks.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#api"
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-contrast"
              >
                View API routes <ArrowRight className="size-4" />
              </Link>
              <Link
                href="#privacy-security"
                className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-semibold text-primary hover:bg-surface-hover"
              >
                Security model <Lock className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[240px_1fr] lg:px-8">
        <aside className="lg:sticky lg:top-6 lg:h-fit">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted">Contents</p>
          <nav className="grid gap-2" aria-label="Documentation sections">
            {sections.map((section) => (
              <Link
                key={section.id}
                href={`#${section.id}`}
                className="rounded-md px-3 py-2 text-sm text-secondary hover:bg-surface-hover hover:text-primary"
              >
                {section.title}
              </Link>
            ))}
          </nav>
        </aside>

        <div className="grid gap-5">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-8 rounded-lg border border-border/70 bg-surface-card p-5 shadow-sm"
              >
                <div className="flex items-start gap-4">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/15 text-accent">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h2 className="text-xl font-semibold tracking-tight text-primary">{section.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-secondary">{section.body}</p>
                  </div>
                </div>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {section.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-border/50 bg-background px-3 py-2 font-mono text-xs text-secondary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </main>
  );
}
