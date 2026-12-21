# Architecture

## Application

- Next.js 16 App Router; route files live under `src/app`.
- React 19 server components are the default. `MotionLink` is a small client component because it reads the user's motion preference and adds a link interaction.
- TypeScript 5.9 strict mode. `@/*` resolves to `src/*`.
- Tailwind CSS 4 is installed through PostCSS. The visual design uses centralized CSS custom properties and explicit responsive component rules in `src/app/globals.css`.
- Vitest 5 runs unit tests in `src/**/*.test.ts(x)`.

## Routes

| Route | File | Purpose |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | Homepage and section overview |
| `/about` | `src/app/about/page.tsx` | Company introduction |
| `/services` | `src/app/services/page.tsx` | Service areas and intended outcomes |
| `/products` | `src/app/products/page.tsx` | Product directory with owner-confirmed development stages |
| `/portfolio` | `src/app/portfolio/page.tsx` | Honest empty state pending verified case studies |
| `/engineering` | `src/app/engineering/page.tsx` | Engineering principles |
| `/ai-automation` | `src/app/ai-automation/page.tsx` | Problem-first AI and automation approach |
| `/security` | `src/app/security/page.tsx` | Current security boundary and deployment gaps |
| `/insights` | `src/app/insights/page.tsx` | Empty state pending approved articles |
| `/contact` | `src/app/contact/page.tsx` | Accessible validation-only contact form; no delivery or storage |
| `POST /api/contact` | `src/app/api/contact/route.ts` | Bounded JSON parsing, same-origin check, validation and lightweight spam filtering; discards valid content |
| `/privacy` | `src/app/privacy/page.tsx` | No-index privacy draft |
| `/terms` | `src/app/terms/page.tsx` | No-index terms draft |

## Component and data organization

- `src/components/brand-mark.tsx`: single replacement point for the temporary text and geometric placeholder. Keep the surrounding header/footer layout when inserting the approved logo.
- `src/components/site-header.tsx`: responsive navigation; HTML `details`/`summary` provide desktop “More” and mobile menu disclosure behavior.
- `src/components/site-footer.tsx`: shared footer and legal links.
- `src/components/page-shell.tsx`: shared page skip link, header, page introduction, main region, and footer.
- `src/components/section-heading.tsx`, `content-card.tsx`: reusable content presentation.
- `src/components/motion-link.tsx`: reduced-motion-aware small interaction, no route/data side effects.
- `src/components/contact-form.tsx`: accessible form state and server response handling.
- `src/lib/contact-validation.ts`: shared server validation and typed field errors.
- `src/lib/site.ts`: company identity, service copy, and product directory data. Product stages are owner-confirmed; feature claims remain conservative.

## Design system

CSS variables in `src/app/globals.css` define cream `#fcfaf7`, emerald-black `#01160d`, blue `#2563EB`, Ibom green `#008751`, and gold `#fcd34d`. `--ibom-green-text` is a darker text shade for contrast. Inter is loaded through `next/font/google` and bundled into the generated site. Responsive rules cover desktop, tablet navigation, and narrow mobile layouts. Focus indicators and reduced-motion overrides are global.

## Technical decisions

- Informational pages are server-rendered/prerendered. A single POST route validates contact submissions and discards them; it has no delivery integration or persistence. There is no database, user account, authentication, or analytics.
- Product apps must stay independent in application, authentication, data, credentials, and deployment. This site is a public directory and must not proxy product operations.
- Motion is limited to homepage link feedback and respects `prefers-reduced-motion`; CSS transitions also have reduced-motion overrides.
- The production script uses Webpack because the earlier Turbopack build tried a sandbox-denied local port bind. `experimental.useTypeScriptCli: false` remains set because the previous Next CLI config reader did not parse valid TypeScript output in this environment.
- No canonical domain is set because a production domain has not been confirmed.

## Security architecture and gaps

- `poweredByHeader` is disabled.
- `.gitignore` excludes `.env*` except `.env.example`; no environment variables are currently required.
- No credentials or privileged operations exist in the site.
- Privacy/Terms drafts use `robots.index: false` until approved.
- Contact uses a 12 KB request cap, server-side field validation, same-origin verification when an Origin header is present, honeypot and minimum-time checks, and `no-store` responses. Valid submissions are discarded. Lightweight checks do not replace host-level rate limiting.
- No delivery provider or destination exists. No API keys or environment variables are needed for contact validation.
- Privacy and Terms are Nigerian-oriented draft documents, not approved policies. CAC non-registration is stated accurately; legal identity/contact and operational details require confirmation and counsel review.
- Hosting, security headers/CSP, monitoring, abuse controls, incident response, and backups must be selected and verified for the actual deployment before production.

The lower-case [`architecture.md`](architecture.md) remains as a compatibility pointer to this canonical document.
