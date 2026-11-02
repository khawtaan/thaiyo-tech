# ThaiYo Craft Sato

Phase 1 website for ThaiYo Craft Sato, built for Vercel with Next.js, TypeScript and Tailwind CSS.

## Local development

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Routes

- `/` — Landing page and age gate
- `/disclaimer` — Terms and policy page

The minimum age is currently configured as 20 in `src/components/age-gate.tsx`. Confirm the final value and all legal copy with qualified Thai legal counsel before production launch.

## Vercel

Import the repository into Vercel. No custom server is required. Use Preview deployments for review before Production.
