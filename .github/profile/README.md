<p align="center">
  <strong>ArcLite</strong><br>
  <em>Privacy-first AI infrastructure for the Solana ecosystem.</em>
</p>

<p align="center">
  <a href="https://arclite.ink"><img src="https://img.shields.io/badge/Website-arclite.ink-181717?style=flat-square" alt="Website"></a>
  <a href="https://docs.arclite.ink"><img src="https://img.shields.io/badge/Docs-docs.arclite.ink-6b7280?style=flat-square" alt="Documentation"></a>
  <a href="https://app.arclite.ink"><img src="https://img.shields.io/badge/App-app.arclite.ink-059669?style=flat-square" alt="App"></a>
  <a href="https://github.com/ArcliteIncGit"><img src="https://img.shields.io/badge/GitHub-ArcliteIncGit-181717?style=flat-square&logo=github" alt="GitHub"></a>
</p>

---

## What is ArcLite?

ArcLite is being built as a **privacy-first, wallet-authenticated AI assistant platform** that lives on Solana. It connects natural language AI interaction with on-chain context — allowing users to query wallets, analyze protocols, inspect tokens, and prepare transactions through a chat interface, without sacrificing data privacy.

The platform is designed around a simple idea: your conversations, wallet data, and on-chain activity should not be logged, sold, or used to train models without your consent. ArcLite processes prompts in-memory with a zero-retention policy and authenticates users through their Solana wallet — no email, no password, no central identity provider.

ArcLite currently includes:

- A **public website** at [arclite.ink](https://arclite.ink) with product information, features, pricing, and documentation
- A **live app** at [app.arclite.ink](https://app.arclite.ink) where users connect their Solana wallet and access the chat workspace
- **Documentation** at [docs.arclite.ink](https://docs.arclite.ink) covering authentication, API routes, staking, and production status
- A **REST API** (Hono) with JWT-based auth, AI inference, wallet data, and on-chain tool execution
- A **database layer** (PostgreSQL + Drizzle ORM) with schema for wallets, sessions, usage, staking, billing, and MCP tools
- A **CI pipeline** (GitHub Actions) running typecheck, lint, and build on push and PR

The project is in active development. Public-facing surfaces are live; the backend API and database-backed flows require environment configuration and deployment validation before full production use.

---

## Why it matters

- **Privacy-first by design** — prompts are not logged or used for training; authentication is wallet-based, not identity-based
- **On-chain context** — the AI understands Solana wallet state, token balances, NFTs, and protocol data
- **Permissionless access** — connect any Solana wallet; no email, no KYC, no gatekeeper
- **Open-weight model support** — tier-gated access to models like Mixtral 7B, Llama 3 70B, and Qwen 2.5 72B
- **Transparent development** — public repository, open CI, clear roadmap, documented production status
- **Single entry point** — website, docs, app, and API connected under one brand and one GitHub organization

---

## Architecture

```text
User / Developer
       |
       v
+----------------------------+
|     ArcLite Website         |  arclite.ink (Vercel)
|     +-- Landing Page        |
|     +-- Docs (/docs)        |
|     +-- App (/app)          |  app.arclite.ink (Vercel)
+----------------------------+
       |
       | HTTPS / JWT Auth
       v
+----------------------------+
|     ArcLite API             |  api.arclite.ink (Render)
|     +-- /health             |
|     +-- /v1/auth/*          |  Wallet challenge + Ed25519 verify
|     +-- /v1/chat/*          |  SSE-streamed AI inference
|     +-- /v1/wallet/*        |  SOL, tokens, NFTs, transactions
|     +-- /v1/tools/*         |  MCP tool execution (Jupiter swaps, etc.)
|     +-- /v1/staking/*       |  Stake positions and management
|     +-- /v1/user/*          |  Profile, usage, billing
+----------------------------+
       |
       +---------+---------+
       |         |         |
       v         v         v
+----------+ +-------+ +----------+
|PostgreSQL| | Redis | | Helius   |
|(Drizzle) | |(Cache)| | RPC API  |
+----------+ +-------+ +----------+
```

---

## Core components

| Component | Purpose | Status |
|---|---|---|
| Landing Website | Public product site and brand entry point | Live |
| Documentation | Developer and user documentation | Live |
| App / Dashboard | Wallet-authenticated chat workspace | Live (requires wallet) |
| REST API | Backend routes, auth, inference, wallet data | Implemented; deployment pending |
| Database Layer | PostgreSQL schema via Drizzle ORM | Schema defined; migrations pending |
| CI Pipeline | Typecheck, lint, and build on push and PR | Active |
| MCP Tools | On-chain tool definitions (swap, price, transfer, stake) | Seeded; execution requires live API |
| GitHub Organization | Public open-source profile and repository map | Being established |

---

## Repository map

| Repository | Purpose | Status |
|---|---|---|
| [Code](https://github.com/ArcliteIncGit/Code) | Main monorepo — website, app, docs, API, CI, deployment configuration | Active development |

The repository is structured as a monorepo:

```
arclite
├── app/     Next.js 16 frontend (Vercel)
└── api/     Hono API backend (Render)
```

---

## Tech stack

| Layer | Technology |
|---|---|
| Frontend Framework | Next.js 16 (React 19, App Router) |
| Styling | Tailwind CSS v4, Radix UI primitives |
| Animation | Framer Motion 12 |
| State | Zustand |
| Backend Framework | Hono 4 |
| API Runtime | Node.js, tsx (dev), tsc (build) |
| Database ORM | Drizzle ORM with postgres-js |
| Database | PostgreSQL |
| Cache | Redis (ioredis) |
| Authentication | Solana wallet (Ed25519 signature + JWT via jose) |
| Blockchain RPC | Helius (Solana) |
| AI Inference | OpenAI-compatible API proxy |
| CI | GitHub Actions |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| DNS | Namecheap |

---

## Development quick start

```bash
git clone https://github.com/ArcliteIncGit/Code.git
cd Code

# Frontend
cd app
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000

# API (separate terminal)
cd ../api
npm install
cp .env.example .env
npm run dev        # http://localhost:4000
```

> Environment variables are required for full production behavior. Never commit real `.env` files.

---

## Current status

ArcLite is in **active development**. Here is where things stand:

| Area | Status |
|---|---|
| Website (arclite.ink) | Live — landing page, documentation, and app entry point |
| App (app.arclite.ink) | Live — wallet connect, chat workspace, staking UI, settings |
| Docs (docs.arclite.ink) | Live — authentication guide, API reference, production notes |
| API (api.arclite.ink) | Implemented in code; health endpoint not yet accessible at time of writing |
| Database | Schema defined (9 tables); migrations and seed scripts written |
| Wallet auth flow | Implemented — challenge → sign → verify → JWT |
| AI chat (SolChat) | Implemented — SSE streaming, model selection, tier gating |
| On-chain tools (SolMCP) | Implemented — swap, price, transfer, NFT metadata, stake |
| Staking UI | Implemented — tier table, stake flow, balance display |
| CI | Active — typecheck, lint, build for app and API |
| Production smoke tests | Not yet automated — manual verification recommended before claiming full production readiness |

---

## Roadmap

### Phase 1 — Public foundation

- [x] Website launch and brand identity
- [x] Documentation structure
- [ ] GitHub organization profile and repository map
- [ ] Main README cleanup
- [ ] Footer and link consistency
- [ ] SEO and Open Graph metadata polish

### Phase 2 — Product readiness

- [ ] API deployment verification and health endpoint validation
- [ ] App-to-API integration smoke tests
- [ ] Environment variable documentation
- [ ] Error, loading, and empty states in the app
- [ ] Database migration pipeline

### Phase 3 — Developer experience

- [ ] Contribution guide
- [ ] Issue and PR templates
- [ ] Security policy and contact
- [ ] Local development documentation
- [ ] Deployment guide for self-hosters

### Phase 4 — Production hardening

- [ ] Test coverage (unit and integration)
- [ ] Monitoring and logging
- [ ] Load testing
- [ ] Release notes and changelog
- [ ] Full production readiness checklist

---

## Contributing

ArcLite is open-source and contributions are welcome. Before contributing:

1. **Fork** the repository and create a feature branch from `master`
2. **Keep changes scoped** — one feature or fix per pull request
3. **Run checks** before opening a PR: typecheck, lint, and build for both `app/` and `api/`
4. **Do not commit secrets** — verify `.env` files, tokens, and keys are excluded
5. **Open a clear PR** with a summary of the change, validation steps, and any environment impact

See [CONTRIBUTING.md](https://github.com/ArcliteIncGit/Code/blob/master/CONTRIBUTING.md) for full guidelines.

---

## Security

- **Do not open public issues** for sensitive vulnerabilities, credential leaks, authentication bypasses, or infrastructure weaknesses.
- Report security issues privately to **[hello@arclite.ink](mailto:hello@arclite.ink)** with the affected URL, route, or commit hash and enough detail to reproduce the issue safely.
- Never commit `.env` files, private keys, API tokens, or production credentials.
- Environment variables are documented through `.env.example` files in each package — use them as templates.

---

## Acknowledgments

ArcLite builds on open-source infrastructure and developer tooling, including Next.js, Hono, Drizzle ORM, PostgreSQL, Redis, Tailwind CSS, Framer Motion, Zustand, Radix UI, Zod, and the Solana ecosystem toolchain. The project is developed and maintained using Vercel, Render, and GitHub.

---

## Official links

- **Website:** [arclite.ink](https://arclite.ink)
- **App:** [app.arclite.ink](https://app.arclite.ink)
- **Docs:** [docs.arclite.ink](https://docs.arclite.ink)
- **GitHub:** [github.com/ArcliteIncGit](https://github.com/ArcliteIncGit)
- **Security contact:** [hello@arclite.ink](mailto:hello@arclite.ink)
