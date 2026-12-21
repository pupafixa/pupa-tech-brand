# Pupafixa Technologies

Corporate website and product directory for Pupafixa Technologies. The site has pages for About, Services, Products, Portfolio, Engineering, AI and Automation, Security and Reliability, Insights, Contact, Privacy and Terms. Product release details, case studies, contact delivery and approved legal details remain pending; the site labels these areas clearly instead of making unsupported claims.

## Stack

- Next.js App Router and React
- TypeScript in strict mode
- Tailwind CSS 4
- Motion for React for reduced-motion-aware primary-link feedback
- Vitest for unit tests
- Inter typography and a centralized temporary brand mark, ready to replace with the official logo

## Local setup

Requires Node.js 20.9 or newer and npm. Use the checked-in lockfile for reproducible installs.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000` for the local corporate site.

The Privacy and Terms pages are no-index drafts pending company and jurisdiction review. Contact submissions are not enabled until a verified delivery destination is configured.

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

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/DEVELOPMENT_GUIDE.md](docs/DEVELOPMENT_GUIDE.md), [docs/PROJECT_STATUS.md](docs/PROJECT_STATUS.md), and [docs/CHATGPT_HANDOVER.md](docs/CHATGPT_HANDOVER.md), along with the [implementation roadmap](docs/implementation-roadmap.md). Corporate pages are informational; the contact API validates and discards submissions, with no delivery or storage configured. Independent Pupafixa products must retain separate application, identity, data, and deployment boundaries.

## Deployment

No production host, domain, monitoring, or deployment pipeline has been configured. See the roadmap before selecting a provider or preparing production deployment. Do not treat a successful local build as a production readiness check.
