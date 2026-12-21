# ChatGPT continuation handover

Continue from this repository and preserve its Git history and existing implementation. Do not recreate the site from a template.

## Repository and Git

- Repository: `pupafixa/pupa-tech-brand`
- GitHub: https://github.com/pupafixa/pupa-tech-brand
- Branch: `main`; remote `origin` is `https://github.com/pupafixa/pupa-tech-brand`.
- Baseline before this implementation: `d8a9d08ee58344a54101c1d18c568095ec9d5450`. Read `git status --short --branch`, `git log -5 --oneline --decorate`, `git rev-parse HEAD`, and `git ls-remote origin refs/heads/main` to establish current state. Do not rely on this document for the eventual newest hash.
- This work is to be committed and pushed only after tests, diff and security review pass. Never force-push or rewrite history. Report actual push state.

## Stack and structure

- Node `>=20.9.0`; package lock is authoritative; use `npm ci` for clean installs.
- Next.js 16.5.3 App Router, React 19.3.1, TypeScript 5.9.3 strict mode, Tailwind CSS 4.3.5, Motion 15.0.3, ESLint 9.39.5, Vitest 5.1.2.
- `src/app/*/page.tsx` contains home and corporate route pages. `src/app/api/contact/route.ts` is the validation-only contact POST endpoint.
- `src/components/` holds the responsive shell, header/footer, temporary wordmark, content primitives, Motion link, and contact form.
- `src/lib/site.ts` is centralized site/product content. `src/lib/contact-validation.ts` is shared server-side input validation.
- `src/app/globals.css` defines design tokens and responsive/accessibility styles.
- `docs/ARCHITECTURE.md`, `docs/DEVELOPMENT_GUIDE.md`, and `docs/PROJECT_STATUS.md` are canonical accompanying references.

## Implemented pages and behavior

Routes: `/`, `/about`, `/services`, `/products`, `/portfolio`, `/engineering`, `/ai-automation`, `/security`, `/insights`, `/contact`, `/privacy`, `/terms`.

- Responsive desktop/mobile navigation and functional internal links; no invented case studies or editorial claims.
- Pupafixa Invoice Studio and ChopFlow are **In development**. PupafixaCare is **Planned / in development**. Features, capabilities and release dates remain unconfirmed; do not embellish.
- The About page states Pupafixa Technologies is not registered with Nigeria's CAC. Never describe it as registered or invent a registration number/address.
- The official logo is deferred. `src/components/brand-mark.tsx` centralizes the temporary wordmark and geometric symbol; do not represent it as official.
- Contact form includes accessible client and server validation, loading/result/error states, bounded JSON requests, optional Origin same-origin check, honeypot and timing filter. It returns validation-only status and discards data. It does not deliver, store or log fields through application code. Hosting logs are provider-dependent. No email/webhook or credentials exist.
- Privacy and Terms are Nigeria-oriented drafts, refer to the Nigeria Data Protection Act 2023, explicitly flag missing legal/operator details and require professional review. They remain `noindex`; do not call them legally approved or claim compliance.

## Design

Cream `#fcfaf7`, emerald-black `#01160d`, blue `#2563EB`, Ibom green `#008751`, gold `#fcd34d`, Inter. Reduced-motion preferences are respected by the small Motion interaction and CSS. Keep the existing component architecture and product independence.

## Security and operational boundaries

- Contact endpoint caps body at 12,000 bytes, validates fields, uses `Cache-Control: no-store`, and returns no delivery promise. Honeypot/timing checks are basic, not rate limiting. Add deployment-level rate limiting and abuse monitoring before a public form is abused; update legal notice before any delivery/storage is configured.
- No DB, account/authentication system, analytics, integration, environment secret, or product backend is added. `.env.example` is comments only; `.env*` is ignored except the example.
- Products must retain separate application, identity, data, credentials and deployment boundaries.
- Privacy/Terms need legal-owner confirmation and counsel. Hosting/domain, production headers, monitoring, incident handling and rollback are not configured. Website is not production ready.

## Verification and continuation

The latest actual check results for this implementation are recorded in `docs/PROJECT_STATUS.md` after final verification. Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build`; build uses `next build --webpack`, may need network for `next/font/google` and may print the existing experimental `useTypeScriptCli` caution. Run `npm audit`, `git diff --check`, inspect full diff and check for secrets and ignored environment files. Never report checks as passing unless they ran successfully.

Next priorities: configure and verify an approved contact destination/service or keep current validation-only behavior; complete legal owner review and missing policy facts; confirm product capability details; choose hosting and deployment safeguards; add browser and accessibility checks; replace the placeholder only after the official asset is supplied. Do not deploy without explicit approval.


## Security/CI continuation update

Latest baseline before security/CI changes: `8c5844e4aa2c10b157ca9df32a169db714afb65b`.

Implemented directly on `main`:
- `.github/workflows/ci.yml` runs lint, typecheck, Vitest, `npm audit --audit-level=high`, and production build on pushes, pull requests, and manual dispatch using Node.js 22.
- `next.config.ts` adds baseline security response headers and a deliberately limited CSP. HSTS is deferred until HTTPS hosting is confirmed; a nonce-based full CSP requires browser QA.
- Contact route rejects Fetch Metadata requests explicitly marked cross-site. Existing exact Origin validation, body bound, validation and no-delivery behavior remain.
- Contact route regression test covers the Fetch Metadata rejection.

Still required:
- GitHub Actions run #1 for commit `334b2db` completed successfully: dependency install, lint, TypeScript, tests, high-severity npm audit and production build all passed.
- Add hosting-level rate limiting and abuse monitoring before exposing contact submissions publicly. Do not substitute process-local rate limiting for a shared edge/distributed control.
- Verify response headers against the selected production host and configure HSTS only after HTTPS is enforced.
- Complete browser, keyboard and assistive-technology QA before tightening CSP.
- No deployment or contact delivery has been configured.


## SEO continuation update

- Added `src/app/robots.ts`: public pages are crawlable and `/api/` is disallowed.
- Root metadata includes Open Graph site name/locale and a Twitter summary card. Existing informational routes already have page-specific title and description metadata; Privacy and Terms remain `noindex` drafts.
- No sitemap or canonical URL is published until a verified production domain is supplied. Do not invent a domain.
- The SEO metadata/robots change requires its own GitHub Actions run before it is considered verified.
