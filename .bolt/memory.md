# Project memory

## Product intent & audience

- Node.js starter scaffolded with vite-react; evolved into glitchtune.com, a ~50-page static site (incl. a healthcare page, AI receptionist blog post, custom 404) with voice functionality via a Supabase edge function.
- Audience: end visitors of glitchtune.com; user works on content/SEO as well as code.
- `/ai-call-automation` leads the service pages with a concrete "rescheduling" example workflow replacing the former generic intro copy.

## Brand personality & voice

- Technical and direct; user communicates in brief, action-oriented requests; sometimes supplies git patches to apply.

## Visual design & UX direction

- Stack defaults: JSX + Tailwind CSS, React hooks, Lucide React icons; avoid extra UI/icon packages unless requested.
- Preference: no text expanding/stretching/zoom effects anywhere.
- Kept interactions: arrows sliding and colour changes on hover; section slide-up and wipe-in entrance animations.
- Homepage waves trimmed to three (below hero, below voice demo, before demo booking); inter-section spacing tightened where middle waves were removed.
- Hero call animation (desktop): sound-bars slowed ~3x, swell on speech, near-flat on pauses.
- Small screens: hero centred (headline, intro, "CALL NOW" mid-screen), per-breakpoint headline sizing, "Line open, answering 24/7" tag with pulsing amber dot + soft amber glow; tag/glow not on desktop.
- Service-page pattern: `ServicePageLayout` accepting `seoTitle`, `subtitle`, `metaDescription`, `heroKeyword`, `onCtaClick`; amber accent links (underline, underline-offset-4); step lists as bordered `bg-night-1` cards in a 1/3-col grid with `aria-labelledby`.
- Links to booking use `/#booking`; booking section loads a moment after homepage — anchor may not land if timing is off.

## Decisions, constraints & rationale

- Workflow: user edits code directly on GitHub; changes sync into Bolt automatically, but Bolt cannot pull on demand. Bolt edits must reach GitHub before user edits there, or sync can revert them. When asked to "update from GitHub", build with what's in Bolt and ask the user what changed if something's missing.
- Deployment: Netlify builds from GitHub; live site only updates after a Netlify rebuild. User approves publish explicitly (e.g. "do not publish yet").
- User supplies patches; apply cleanly to named files, preserving newer work, then run `npm run typecheck` and `npm run build` and point to preview.
- SEO hygiene: keep `metaDescription` under ~160 chars (Google truncates); bump `pages.ts` lastmod dates alongside content edits. New from GitHub: a search-engine update notification script (dry-run by default, only sends when explicitly run post-launch) plus its site-verification file (meant to be public, no secret).
- Voice backend: Supabase edge function; keep live Supabase matching the repo by redeploying from Bolt-side code.
- Build uses fast browserless prerender (~50 pages + 404); custom page-checker script validates built pages.
- Code rule: only one "ignore this check" comment allowed; two currently exist (one in the voice demo box flagged for removal on request).
- `.bolt/prompt` holds authoritative design/stack instructions; not restated here.

## Open questions & assumptions

- Resolved: latest GitHub edits are now in Bolt (verified via build; user asked to check GitHub and new files arrived).
- Unresolved: whether to remove the duplicate "ignore this check" comment in the voice demo box.
- Unresolved: `/ai-call-automation` preview check — rescheduling example present and "book a demo for your call flow" anchor lands correctly (timing risk).
- Unresolved: homepage wave removal/spacing, centred mobile hero, hero animation tuning not yet reviewed in a browser.
- Unresolved: healthcare page meta description is 175 chars (may be truncated); user hasn't confirmed shortening it.
- Unresolved: Supabase voice function not yet confirmed working end-to-end on a real call.
- Unresolved: nothing published as of last turn; page checker reported 3 warnings, 0 errors.
- Assumption: GitHub ↔ Bolt sync and Netlify deploys from the same repo remain source of truth; Supabase functions deployed from Bolt-side code.