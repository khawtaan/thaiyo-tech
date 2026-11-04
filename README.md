# ThaiYo Craft Sato

ThaiYo Craft Sato is a Thai-language product showcase and traceability mockup built with Next.js and TypeScript. The public demo is deployed on Vercel and uses read-only mock data (traceability flavor selection is randomized) without a database or production sensor connection.

## Current status

- Phase 1: Landing page, age gate and disclaimer — complete
- Phase 2: Product showcase, flavors and digital experience — complete
- Phase 3: Traceability, Product Info and batch provenance — complete
- Phase 4: Smart Farm dashboard mockup — complete
- Phase 5: Smart Factory dashboard mockup — complete

The public demo uses a 20-year minimum age gate, Thai content, approved product presentation copy, four flavor variants, Product Info pages, a Thailand origin map at province level, and clearly labelled demo data.

## Public deployment

- Production: [thaiyo.vercel.app](https://thaiyo.vercel.app)
- Repository: [github.com/khawtaan/thaiyo-tech](https://github.com/khawtaan/thaiyo-tech)

## Routes

- `/` — Landing page and age gate
- `/main` — ThaiYo brand, product and flavor showcase
- `/disclaimer` — Terms, responsible drinking, privacy and usage information
- `/traceability` — Manual code entry and simulated QR scan entry point
- `/product-info/[code]` — Batch and flavor Product Info page
- `/smart-factory` — Seven-zone isometric factory map, thirteen interactive sensor checkpoints, Original/Yuzu batch selector, 21-day process Gantt and event log
- `/smart-farm` — Smart Farm dashboard mockup with province-level origin map, KPI cards, soil-moisture trend and sample weather view

## Demo data and privacy boundary

- Phase 3–5 data is stored in read-only TypeScript files and resets on reload.
- No database, authentication, real QR camera access or sensor integration is used.
- Farm information is shown at province level only; real coordinates, field boundaries and personal information are not displayed.
- Weather and sensor values are explicitly sample/demo values, not official forecasts, measurements, agricultural advice or product claims.
- Sensory values and production events are mock presentation data and are not quality certificates or health claims.

## Local development

Requirements: Node.js 22 (matching CI) and npm.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Checks

Run the full validation set before deployment:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

## Deployment workflow

1. Run the validation commands above.
2. Complete the responsive device review in [DEVICE-REVIEW.md](./DEVICE-REVIEW.md).
3. Push the reviewed commit to `main`.
4. Confirm the Vercel Production deployment and test the public routes.

No custom server or environment variables are required for the current demo.

## Verification and scope

Local typecheck, lint, 11 unit tests and production build pass. Browser verification covers responsive layouts, age gate, traceability, farm selection and factory batch/sensor/Gantt interactions. See [DEVICE-REVIEW.md](./DEVICE-REVIEW.md) for the final review evidence.

Real hardware touch, Safari/iOS and assistive-technology certification are not claimed. Database, IoT, authentication, role-based access, persistent audit trails, real camera scanning and export/report are outside this demo. Unknown non-empty traceability codes intentionally open a sample published batch; they are not proof of product authenticity.

## Files and documents

- [TODO.md](./TODO.md): completed demo implementation only.
- [PHASES-3-5-DESIGN.md](./PHASES-3-5-DESIGN.md): demo design and implementation boundary.
- [DEPLOYMENT.md](./DEPLOYMENT.md): environment and deployment verification status.
- [bin/](./bin/): recoverable archived, unused assets; not served as website assets.

Production and Preview URLs refer to existing deployments. The latest Phase 5 release must be verified after GitHub push and Vercel build; local success alone does not establish deployment success.
