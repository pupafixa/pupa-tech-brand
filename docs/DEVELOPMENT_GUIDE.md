# Development guide

## Requirements

- Node.js `>=20.9.0` (verified runtime: Node `v24.22.2`).
- npm (verified runtime: npm `11.19.1`).
- Network access during a production build is currently required so `next/font/google` can fetch Inter. Next bundles the font into output; visitors do not make a runtime request to Google for this font.

## Dependencies

The checked-in `package-lock.json` is authoritative. Direct installed versions verified at handover:

- Next.js 16.5.3; React and React DOM 19.3.1.
- TypeScript 5.9.3.
- Tailwind CSS and `@tailwindcss/postcss` 4.3.5.
- Motion 15.0.3.
- ESLint 9.39.5 and `eslint-config-next` 16.5.3.
- Vitest 5.1.2.

Use `npm ci` for a reproducible install. Do not edit the lockfile manually.

## Environment variables

None are currently required. `.env.example` contains comments only. Do not add real credentials to Git. If an approved contact or deployment integration is introduced, document variable names and safe placeholders here and in `.env.example`; provide values only through the chosen deployment secret store.

## Local development

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. App Router routes are under `src/app`.

## Checks

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

Vitest currently covers company identity, product names/unconfirmed statuses, and service outcome data. The production script explicitly invokes `next build --webpack`. Next may print the existing experimental `useTypeScriptCli` caution.

## Production and deployment

- No hosting target, production domain, deployment pipeline, monitoring or rollback plan is configured.
- Do not deploy until an owner and target are approved and deployment-specific headers, environment handling, monitoring and rollback have been verified.
- Privacy and Terms are drafts and `noindex`; do not publish them as approved policies until reviewed.
- Do not enable a contact form without an approved delivery destination. If implemented, validate on the server, bound input size, handle errors safely, and use abuse controls and secret-backed delivery configuration appropriate to the host. Do not claim delivery until verified.
- Product applications must remain independently deployed and data-isolated.
