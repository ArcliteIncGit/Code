# ArcLite

> **Privacy-first AI assistant platform built natively on Solana.**
> Zero data retention. Open-weight models. Wallet-authenticated.

---

## Architecture

```
arclite.ink/
├── app/                  # Next.js 16 frontend (landing, dashboard, chat)
├── api/                  # Hono.js backend (REST, WebSocket, inference proxy)
└── solana_dot_equivalent.md  # Solana program spec & wallet integration
```

## Features

- **Landing Page** — Product showcase, waitlist, brand identity
- **SolChat** — Real-time AI chat with Solana wallet auth
- **Dashboard** — Usage metrics, staking overview, history
- **Staking ($ARCL)** — Stake ARCL tokens for inference credits
- **Settings** — Model selection, API key management, privacy controls
- **Solana Wallet Integration** — Phantom, Solflare, Backpack
- **State Management** — Zustand stores for wallet, chat, UI
- **Dark Theme** — Tailwind CSS v4 dark mode by default

## API Endpoints

| Route | Description |
|---|---|
| `POST /api/v1/chat` | Streamed AI inference |
| `POST /api/v1/wallet/verify` | Verify wallet signature |
| `GET /api/v1/staking/balance` | ARCL staking balance |
| `POST /api/v1/staking/stake` | Stake ARCL tokens |
| `POST /api/v1/staking/withdraw` | Withdraw staked ARCL |
| `GET /api/v1/settings/models` | Available model list |

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 16, React 19, TypeScript |
| Styling | Tailwind CSS v4, Framer Motion |
| State | Zustand |
| UI Components | Radix UI primitives, Lucide icons |
| Backend | Hono.js, Node.js |
| Database | PostgreSQL (Drizzle ORM) |
| AI Runtime | Ollama / OpenAI-compatible API |
| Wallet | @solana/wallet-adapter-* |
| Auth | Wallet signature verification (JWT) |
| Cache | Redis (ioredis) |
| Tokens | JWT (jose), Zod validation |

## Environment Variables

### Backend (`api/.env`)

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `JWT_SECRET` | JWT signing secret |
| `HELIUS_API_KEY` | Helius RPC proxy key |
| `INFERENCE_API_URL` | AI inference endpoint |
| `CORS_ORIGINS` | Allowed CORS origins |

### Frontend (`app/.env.local`)

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public site URL |
| `NEXT_PUBLIC_API_URL` | Backend API URL |
| `NEXT_PUBLIC_RPC_URL` | Solana RPC URL |

---

Built with Solana + AI.
