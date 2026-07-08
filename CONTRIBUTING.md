# Contributing to ArcLite

Thank you for considering contributing to ArcLite. This document outlines the process for contributing to the project.

## Code of conduct

This project follows a code of conduct. By participating, you agree to maintain a respectful and constructive environment. See [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) for details.

## Getting started

1. Fork the repository.
2. Clone your fork:
   ```bash
   git clone https://github.com/ArcliteIncGit/Code.git
   cd Code
   ```
3. Set up the development environment:
   ```bash
   cd app
   npm install
   cp .env.example .env.local
   cd ../api
   npm install
   cp .env.example .env
   ```

## Development workflow

ArcLite is a monorepo with two packages:

- **`app/`** — Next.js 16 frontend
- **`api/`** — Hono API backend

### Frontend (app)

```bash
cd app
npm run dev       # Start dev server on port 3000
npm run typecheck # TypeScript check
npm run lint      # ESLint
npm run build     # Production build
```

### API (api)

```bash
cd api
npm run dev       # Start dev server with hot reload on port 4000
npm run typecheck # TypeScript check
npm run build     # Production build
npm run db:seed   # Seed database with MCP tools
```

## Pull request guidelines

1. **Scope** — Keep each PR focused on a single change. Avoid mixing refactors with features.
2. **Branch** — Create a feature branch from `master`:
   ```bash
   git checkout -b feat/my-change
   ```
3. **Commit** — Write clear commit messages. Use conventional commits if possible.
4. **Validation** — Run all checks before opening a PR:
   ```bash
   cd app && npm run typecheck && npm run lint && npm run build
   cd ../api && npm run typecheck && npm run build
   ```
5. **Secrets** — Verify no `.env`, `.env.local`, tokens, or credentials are included in the diff.
6. **Description** — Open a PR with a clear summary of the change, validation steps, and any environment impact.

## Security

Report security issues privately to **hello@arclite.ink**. Do not open public issues for sensitive vulnerabilities.

## Questions

Open a discussion or reach out through the repository issues for non-security questions.
