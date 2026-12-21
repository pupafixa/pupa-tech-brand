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

Vitest covers company identity, owner-confirmed product stages, service outcomes, contact input validation, and contact API behavior. The contact route accepts bounded JSON, validates fields, and discards valid submissions because no delivery service is configured. Its honeypot and timing checks are basic filters; configure platform-level rate limiting and abuse monitoring before public release. The production script explicitly invokes `next build --webpack`. Next may print the existing experimental `useTypeScriptCli` caution.

## Production and deployment

- No hosting target, production domain, deployment pipeline, monitoring or rollback plan is configured.
- Do not deploy until an owner and target are approved and deployment-specific headers, environment handling, monitoring and rollback have been verified.
- Privacy and Terms are Nigerian-oriented drafts and `noindex`; confirm legal identity, contact details, processing practices and obtain professional legal review before treating them as final policies.
- The contact form currently validates only. It does not deliver or store messages. Do not claim delivery. A future provider requires an approved destination, server-only secret configuration, safe failure handling, platform abuse controls and end-to-end verification. Update privacy notices before enabling that flow.
- Pupafixa Technologies is not registered with Nigeria's CAC. Do not add registration claims or identifiers unless they become verified.
- Product applications must remain independently deployed and data-isolated.
