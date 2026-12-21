# Implementation roadmap

## Phase 1 — Repository assessment (complete)

- Confirmed the repository is `pupafixa/pupa-tech-brand`, checked out on `main`.
- Working tree was clean; the only commit was `db4e148` (`Initial commit`).
- Found only a short README: no framework, dependencies, source code, tests, brand assets, or deployment configuration.
- Runtime available: Node.js 24.22.2 and npm 11.19.1.
- No remotes beyond `origin` (`https://github.com/pupafixa/pupa-tech-brand`).
- Blockers for final public-facing site: official logo; approved product destinations and visuals; verified portfolio material; company contact details; approved privacy/legal inputs.

## Phase 2 — Secure foundation (foundation implemented)

- Establish Next.js App Router, strict TypeScript, Tailwind CSS, and minimal quality tooling.
- Added a static preview page, project scripts, strict TypeScript configuration, Tailwind integration, reduced-motion and focus defaults, environment example, and lint/test tooling.
- Verified the current foundation with lint, typecheck, one unit test, and a production build.
- Keep the first page as a foundation preview until approved brand assets and content are available.
- No database, authentication, contact submission, analytics, or paid integrations are justified yet.
- Define validation and server-side handling when a real business workflow is approved.

The production build uses webpack because Turbopack attempted a local port bind that the execution sandbox denied. Next's CLI based TypeScript config reader also failed to parse valid compiler output, so the build uses Next's TypeScript API reader (`experimental.useTypeScriptCli: false`). Revisit these choices when the deployment build environment is established.

## Phase 3 — Brand and user experience (temporary implementation complete)

- Established cream, emerald-black, blue, Ibom green, and gold design tokens, Inter typography, responsive navigation, accessible section structure, visible focus, a skip link, and reduced-motion handling.
- Centralized the temporary wordmark in `src/components/brand-mark.tsx`. It is clearly marked as a placeholder, not the official logo.
- Replace the temporary mark when the official logo is supplied; keep that change within the brand component.

## Phase 4 — Corporate pages (page set implemented; approvals pending)

- Implemented Home, About, Services, Products, Portfolio, Engineering, AI and Automation, Security and Reliability, Insights, Contact, Privacy, and Terms routes.
- Product status and public details remain unconfirmed; case studies and contact details still need verified material. Privacy and Terms are no-index drafts pending legal owner and jurisdiction review.
- Publish only verified company claims. Distinguish product concepts and development status clearly.

## Phase 5 — Business functionality

- Contact submission and delivery remain disabled until an approved destination and handling method are provided. Add server-side validation and delivery only after those inputs are confirmed.
- Keep product applications independently deployed and data-isolated.
- Avoid an admin dashboard unless actual content operations require one.

## Phase 6 — Quality and security

- Add unit, component, and end-to-end coverage for implemented user journeys.
- Run type, lint, tests, production build, dependency review, accessibility, and security checks.
- Resolve critical and high severity findings before release consideration.

## Phase 7 — Production readiness

- Select hosting only after requirements and ownership are confirmed.
- Document environment variables, monitoring, rollback, and any real backup/recovery arrangements.
- Do not claim production readiness until relevant controls are configured and verified.

## Phase 8 — Deployment and handover

- Prepare and verify deployment configuration.
- Deployment, production infrastructure changes, and public claims require the appropriate approval.
- Handover records actual test, commit, and deployment evidence.

## Current handover status

- `PROJECT_STATUS.md`, `ARCHITECTURE.md`, `DEVELOPMENT_GUIDE.md`, and `CHATGPT_HANDOVER.md` capture the current implementation and known blockers.
- The latest implementation is on local `main`; synchronize only after the complete verification and review described in the handover.
