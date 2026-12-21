# Architecture

## Current foundation

- Next.js App Router with React server components by default.
- TypeScript strict mode.
- Tailwind CSS through the PostCSS integration.
- Motion for React is available for future purposeful interactions; use it only in client components that need motion.
- Vitest is intended for unit tests; Playwright can be added when end-to-end journeys are implemented.

## Boundaries

The corporate site is a public brand and product directory. Independent products retain their own applications, authentication, authorization, databases, credentials, deployments, and data ownership. The corporate site must not proxy private product operations.

## Current data flow

The current foundation is static and has no database, form submission, authentication, or external service. No customer data is collected or persisted.

## Security posture

- Strict TypeScript and server components by default.
- `poweredByHeader` is disabled.
- Environment files are ignored, with `.env.example` allowed for placeholders.
- There are no secrets or privileged operations in the current foundation.
- Content Security Policy, rate limiting, monitoring, and form-specific controls should be selected when actual integrations and deployment constraints are known.

## Deployment

No hosting provider or production environment has been configured. This repository does not yet have a production deployment target.
