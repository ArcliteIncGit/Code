# Next.js Agent Rules

This project uses Next.js. Before making any changes, check the bundled documentation in `node_modules/next/dist/docs/` for details on breaking changes, new APIs, and current best practices. Do not rely on external documentation sources.

## Key Considerations

- Next.js may have breaking changes between versions — always verify against the local docs.
- The App Router is the primary routing paradigm.
- Server Components are the default — use the `"use client"` directive only when interactivity is needed.
- Tailwind CSS v4 is used — check for any CSS configuration changes relative to v3.
