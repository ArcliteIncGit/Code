# ArcLite

Privacy-first AI assistant platform for Solana workflows. The repository contains the production web client, hosted app, docs surface, and API service.

## Architecture

```text
arcliteink/arclite
├── app/  Next.js app for arclite.ink, app.arclite.ink, and docs.arclite.ink
└── api/  Hono API deployed to Render
```

## Production Routing

| Host | Target | Notes |
| --- | --- | --- |
| `https://arclite.ink` | Next.js landing page on Vercel | Canonical marketing URL |
| `https://www.arclite.ink` | Redirect to `https://arclite.ink` | Permanent redirect |
| `https://docs.arclite.ink` | Next.js `/docs` route on Vercel | Host-aware middleware rewrites docs traffic |
| `https://app.arclite.ink` | Next.js `/app` routes on Vercel | Private routes are noindexed |
| `https://api.arclite.ink` | Render `api/` service | `/health` and `/v1/status` expose health/status |

## Environment Variables

### Frontend (`app`)

```env
NEXT_PUBLIC_SITE_URL=https://arclite.ink
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_RPC_URL=https://api.mainnet-beta.solana.com
```

### API (`api`)

```env
DATABASE_URL=postgresql://user:password@host:5432/arclite
JWT_SECRET=replace-with-at-least-32-random-characters
HELIUS_API_KEY=your-helius-api-key
HELIUS_RPC_URL=https://mainnet.helius-rpc.com/?api-key=your-helius-api-key
INFERENCE_API_URL=https://your-inference-provider.example/v1
INFERENCE_API_KEY=
REDIS_URL=redis://user:password@host:6379
CORS_ORIGINS=http://localhost:3000
```

## Local Validation

```bash
cd app
npm ci
npm run typecheck
npm run lint
npm run build

cd ../api
npm ci
npm run typecheck
npm run build
```

## Deployment Notes

- Vercel should use `app/` as the project root and deploy from the production branch.
- Render should use `api/render.yaml` or equivalent settings with `npm install && npm run build` and `npm start`.
- GitHub Actions run typecheck, lint, and build for the app and typecheck/build for the API on pushes and pull requests.
- Never commit `.env`, `.env.local`, database dumps, private keys, or production credentials.
