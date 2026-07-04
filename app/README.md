# ArcLite — Landing Page

Next.js 16 frontend for ArcLite.

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Zustand
- Radix UI
- Lucide React
- Solana Wallet Adapter

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Public site URL |
| `NEXT_PUBLIC_API_URL` | Backend API URL |
| `NEXT_PUBLIC_RPC_URL` | Solana RPC URL |

## Project Structure

```
app/
├── src/
│   ├── app/          # Next.js App Router pages
│   ├── components/   # Shared UI components
│   ├── hooks/        # Custom React hooks
│   ├── lib/          # Utilities & config
│   ├── stores/       # Zustand stores
│   └── styles/       # Global styles
├── public/           # Static assets
└── package.json
```

## Docker

```bash
docker build -t arclite-landing .
docker run -p 3000:3000 arclite-landing
```
