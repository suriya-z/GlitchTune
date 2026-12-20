# Constraints

Last reviewed: 2026-12-10

This file is the bar a change must clear before it ships, whether a person or an agent wrote it.

## Floor (always enforced, no setup required)

- No new suppression comments: `@ts-ignore`, `@ts-expect-error`, `eslint-disable`.
- No unimplemented stubs: `throw new Error("Not implemented")`, empty `catch {}` without a comment saying why it is safe.
- No secrets in source. API keys live in Netlify or Supabase environment variables, never in `src/` or `public/`.
- **No claim on the site that the business cannot back.** No invented clients, testimonials, metrics, certifications, language support or guarantees.
  - Illustrative examples (scripted calls, sample reports) must say they are illustrative on the page itself.
  - A new fact about the service, such as a policy, a language or a guarantee, needs the owner's confirmation before it is published.
- This file does not get weakened to make a change pass.

## Enforced with numbers

| Dimension | Rule | Checked by | Runs at | Why |
|---|---|---|---|---|
| Types | Zero type errors | `npm run typecheck` | every change | Baseline is 0 today. |
| Lint | Zero errors | `npx eslint .` | every change | Baseline is 0 errors today. |
| Prerendered pages | Every page in `src/data/pages.ts` builds to HTML with a unique title and description, one canonical, an `<h1>` and valid JSON-LD. No internal link points at a missing page. No image lacks alt text. | `npm run build` (runs `scripts/verify-dist.mjs`) | before every deploy | The build fails on these today. It is the site's external, crawler's-eye check. |
| Route registry | A new route is added to both `src/App.tsx` and `src/data/pages.ts` | `npm run build` (the sitemap and the link check fail otherwise) | before every deploy | A route missing from `pages.ts` is never prerendered or listed in the sitemap. |

## Measured, not yet enforced

| Metric | Today | Direction | Source |
|---|---|---|---|
| ESLint warnings | 4 | must not grow | `npx eslint .` |
| Suppression comments in `src/` | 1 | must not grow | `grep -rn "ts-ignore\|eslint-disable" src` |
| Homepage mobile LCP (lab) | 5.56 s | must not grow; target 2.5 s | 2026-12-09 audit, Playwright with 4x CPU throttling and 1.6 Mbps |
| verify-dist warnings | 1 (the /solutions/healthcare meta description is 175 characters) | must not grow | `npm run build` output |

Local preview note: `vite preview` serves the home page HTML for `/faq` and other paths without a trailing slash, which causes React hydration errors (#418, #422) in the console. Netlify's `_redirects` serves the right file. Test prerendered pages locally with the trailing slash (`/faq/`).

## Exceptions

| ID | Rule | Path | Reason | Owner | Expires |
|---|---|---|---|---|---|
| (none) | | | | | |
