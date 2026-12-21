# Pupafixa Technologies

Corporate website and product directory for Pupafixa Technologies. The homepage introduces the company, services, product directory and engineering approach. Product release details, case studies, contact information and some approved company materials are still being confirmed, so the site labels those areas clearly instead of making unsupported claims.

## Stack

- Next.js App Router and React
- TypeScript in strict mode
- Tailwind CSS 4
- Motion for React (reserved for purposeful client-side interactions)
- Vitest for unit tests
- Inter typography and a centralized temporary brand mark, ready to replace with the official logo

## Local setup

Requires Node.js 20.9 or newer and npm. Use the checked-in lockfile for reproducible installs.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000` for the local corporate site.

## Environment configuration

There are currently no integrations or required environment variables. `.env.example` contains no credentials. Copy it only if local configuration becomes necessary, and never commit a populated environment file. Document each new variable in `.env.example` with a placeholder and in the relevant operational documentation.

## Commands

```sh
npm run dev       # local development
npm run lint      # ESLint
npm run typecheck # TypeScript validation
npm test          # unit tests
npm run build     # production build
```

## Architecture and security

See [docs/architecture.md](docs/architecture.md) for current boundaries and data flow, and [docs/implementation-roadmap.md](docs/implementation-roadmap.md) for project phases and blockers. The current page is static: it does not collect or persist user data, authenticate users, or call external services. Independent Pupafixa products must retain separate application, identity, data, and deployment boundaries.

## Deployment

No production host, domain, monitoring, or deployment pipeline has been configured. See the roadmap before selecting a provider or preparing production deployment. Do not treat a successful local build as a production readiness check.
