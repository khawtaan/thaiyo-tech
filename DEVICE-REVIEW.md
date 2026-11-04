# ThaiYo Demo Browser Review

## Scope

Browser viewport verification is the release check for this demo. Physical-device touch, Safari/iOS and real screen-reader certification are not performed or claimed; they are outside this completed demo scope.

## Completed checks

- [x] Previous responsive review: 320, 390, 768, 1024 and 1440px (2026-11-03, f6380cf).
- [x] Main and Factory: 375, 768 and 1440px; batch selection and sensor detail (2026-11-04).
- [x] Main links and anchors; Traceability, Farm, Factory and Disclaimer return HTTP 200.
- [x] Original and Yuzu: thirteen checkpoints, shared 21-day Gantt and batch-specific QC state.
- [x] Typecheck, lint, existing eleven unit tests and production build.

## Final review

- [x] Local production build: 45 route/viewport combinations (9 routes × 320, 390, 768, 1024, 1440px); HTTP 200, no document horizontal overflow.
- [x] Age validation rejects 2020 and accepts 2000 via form submission.

Date: 2026-11-04. Target: local production build at localhost:3001, before release commit. Final runtime outcomes are reported with the release commit. Previous published deployments do not verify this new release.

## Release pattern

Complete code/build and browser checks, record actual outcomes, commit/push, then confirm Vercel and public routes separately. Do not mark a deployment complete based on local checks alone.
