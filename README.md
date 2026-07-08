# ArcLite

Privacy-first AI assistant platform for Solana workflows. This monorepo contains the production web client, hosted app, documentation surface, and API service.

## Repository structure

```
arclite
├── app/    Next.js 16 frontend — website, docs, and app
└── api/    Hono API backend — auth, chat, wallet, tools, staking
```

## Production routes

| Host | Target | Notes |
|---|---|---|
| [arclite.ink](https://arclite.ink) | Next.js landing page (Vercel) | Canonical marketing URL |
| [docs.arclite.ink](https://docs.arclite.ink) | Next.js `/docs` route (Vercel) | Host-aware middleware rewrites docs traffic |
| [app.arclite.ink](https://app.arclite.ink) | Next.js `/app` routes (Vercel) | Private routes are noindexed |
| [api.arclite.ink](https://api.arclite.ink) | Hono API service (Render) | Health and status endpoints |

## Environment variables

### Frontend (`app/`)

```env
NEXT_PUBLIC_SITE_URL=https://arclite.ink
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_RPC_URL=https://api.mainnet-beta.solana.com
```

### API (`api/`)

```env
DATABASE_URL=postgresql://user:password@localhost:5432/arclite
JWT_SECRET=replace-with-at-least-32-random-characters
HELIUS_API_KEY=your-helius-api-key
HELIUS_RPC_URL=https://mainnet.helius-rpc.com/?api-key=your-helius-api-key
INFERENCE_API_URL=https://your-inference-provider.example/v1
INFERENCE_API_KEY=
REDIS_URL=redis://user:password@host:6379
CORS_ORIGINS=http://localhost:3000
```

## Local development

### Frontend

```bash
cd app
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

### API

```bash
cd api
npm install
cp .env.example .env
npm run dev        # http://localhost:4000
```

## Available scripts

### Frontend (`app/`)

| Script | Description |
|---|---|
| `npm run dev` | Start Next.js dev server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | TypeScript type checking |

### API (`api/`)

| Script | Description |
|---|---|
| `npm run dev` | Start dev server with hot reload (tsx watch) |
| `npm run build` | Compile TypeScript |
| `npm run typecheck` | TypeScript type checking |
| `npm run start` | Run compiled output |
| `npm run db:seed` | Seed MCP tools into database |

## Validation

Run these before opening a pull request:

```bash
cd app && npm run typecheck && npm run lint && npm run build
cd ../api && npm run typecheck && npm run build
```

## Deployment

- **Vercel** — Use `app/` as the project root. Deploy from the production branch.
- **Render** — Use `api/` as the service root with `npm install && npm run build` and `npm start`.
- **GitHub Actions** — CI runs typecheck, lint, and build for both packages on push and pull request.
- Never commit `.env`, `.env.local`, database dumps, private keys, or production credentials.

## Troubleshooting

- **Wallet connect fails** — Ensure the API is running on the port specified in `NEXT_PUBLIC_API_URL`.
- **Type errors after pull** — Run `npm install` in both packages to sync dependencies.
- **Build fails** — Check Node.js version (22+ required) and verify `.env` files are present.
- **API health check fails** — Confirm the database, Redis, and Helius RPC endpoints are accessible.

## Links

- Website: [arclite.ink](https://arclite.ink)
- Documentation: [docs.arclite.ink](https://docs.arclite.ink)
- App: [app.arclite.ink](https://app.arclite.ink)
- GitHub: [ArcliteIncGit](https://github.com/ArcliteIncGit)
- Security: [hello@arclite.ink](mailto:hello@arclite.ink)

## License

Not yet specified.
