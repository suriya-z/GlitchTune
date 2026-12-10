# Project memory

## Product intent & audience

- Node.js starter scaffolded with vite-react; evolved into glitchtune.com, a ~33-page static site (incl. a healthcare page and an AI receptionist blog post) with voice functionality via a Supabase edge function.
- Audience: end visitors of glitchtune.com; user works on content/SEO as well as code.
- `/ai-call-automation` page leads the service pages with a concrete "rescheduling" example workflow replacing the former generic intro copy.

## Brand personality & voice

- Technical and direct; user communicates in brief, action-oriented requests; sometimes supplies git patches to apply.

## Visual design & UX direction

- Stack defaults: JSX + Tailwind CSS, React hooks, Lucide React icons; avoid extra UI/icon packages unless requested.
- Design expectation: beautiful, distinctive, production-quality UIs.
- Preference: no text expanding/stretching/zoom effects anywhere (removed earlier).
- Kept interactions: arrows sliding and colour changes on hover; section slide-up and wipe-in entrance animations.
- Homepage waves trimmed to three (below hero, below voice demo, before demo booking); inter-section spacing tightened where middle waves were removed.
- Hero call animation (desktop): sound-bars slowed ~3x, swell on speech, near-flat on pauses.
- Small screens: hero centred (headline, intro, "CALL NOW" mid-screen), per-breakpoint headline sizing, "Line open, answering 24/7" tag with pulsing amber dot + soft amber glow; tag/glow not on desktop.
- Service-page pattern in use: `ServicePageLayout` accepting `seoTitle`, `subtitle`, `metaDescription`, `heroKeyword`, `onCtaClick`; amber accent links (underline, underline-offset-4); step lists as bordered `bg-night-1` cards in a 1/3-col grid with `aria-labelledby`.
- Links to booking use `/#booking`; note: booking section loads a moment after homepage — anchor may not land if timing is off.

## Decisions, constraints & rationale

- Workflow: user edits code directly on GitHub; changes sync into Bolt. Bolt edits must reach GitHub before user edits there, or sync can revert them.
- Deployment: Netlify builds from GitHub; live site only updates after a Netlify rebuild. User approves publish explicitly (e.g. "do not publish yet").
- User supplies patches; apply them cleanly to the two named files, preserving newer work, then run `npm run typecheck` and `npm run build` and point to preview.
- SEO hygiene: keep `metaDescription` concise (~under ~160 chars) since Google truncates; `pages.ts` lastmod dates bumped alongside content edits.
- Voice backend: Supabase edge function, model "sonic-3.6"; redeployed from Bolt-side code to keep live Supabase matching the repo.
- Build uses a fast browserless prerender (no headless browser); 33 pages generated; custom page-checker script validates built pages.
- `.bolt/prompt` holds authoritative design/stack instructions; not restated here.

## Open questions & assumptions

- Unresolved: user to verify `/ai-call-automation` in preview — new rescheduling example present and "book a demo for your call flow" actually lands on the booking section (anchor timing risk).
- Unresolved: homepage wave removal/spacing, centred mobile hero, and hero animation tuning not yet reviewed in a browser post-publish.
- Unresolved: healthcare page meta description is 175 chars (may be truncated); user hasn't confirmed shortening it.
- Unresolved: Supabase voice function redeployment not yet confirmed working end-to-end on a real call.
- Unresolved: patched changes not yet published/pushed to GitHub.
- Assumption: GitHub ↔ Bolt sync and Netlify deploys from the same repo remain source of truth; Supabase functions deployed from Bolt-side code.