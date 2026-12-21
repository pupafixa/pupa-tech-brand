# Architecture

## Current foundation

- Next.js App Router with React server components by default.
- TypeScript strict mode.
- Tailwind CSS through the PostCSS integration.
- Motion for React is used for small primary-link interactions and checks the user's reduced-motion preference. CSS transitions also have reduced-motion overrides.
- Vitest is intended for unit tests; Playwright can be added when end-to-end journeys are implemented.

## Boundaries

The corporate site is a public brand and product directory. Independent products retain their own applications, authentication, authorization, databases, credentials, deployments, and data ownership. The corporate site must not proxy private product operations.

## Current data flow

The current site is static and has no database, form submission, authentication, analytics, or application API. No customer data is collected or persisted. The mobile navigation and secondary desktop navigation use native HTML disclosure behavior. Contact remains informational until a verified message destination and delivery method are available.

## Security posture

- Strict TypeScript and server components by default.
- `poweredByHeader` is disabled.
- Environment files are ignored, with `.env.example` allowed for placeholders.
- There are no secrets or privileged operations in the current foundation.
- Product development states, product capabilities, case studies, contact details, and official brand assets are not asserted until verified.
- Privacy and Terms routes are clearly marked drafts and excluded from indexing pending company and jurisdiction review.
- Content Security Policy, rate limiting, monitoring, and form-specific controls should be selected when actual integrations and deployment constraints are known.

## Deployment

No hosting provider or production environment has been configured. This repository does not yet have a production deployment target.
