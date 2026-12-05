# Project memory

## Product intent & audience

- Node.js starter, scaffolded with vite-react; evolved into a real site (glitchtune.com) with ~33 static pages, including a healthcare page.
- Audience: end visitors of glitchtune.com; user works on content/SEO as well as code.
- Site includes voice functionality powered by a Supabase edge function (user had asked for Supabase; it's part of the live stack).

## Brand personality & voice

- Technical and direct; user communicates in brief, action-oriented requests.

## Visual design & UX direction

- Stack defaults: JSX + Tailwind CSS, React hooks, Lucide React icons; avoid extra UI/icon packages unless requested.
- Design expectation: beautiful, distinctive, production-quality UIs.
- Preference: no text expanding/stretching/zoom effects anywhere. Removed: heading "widen into place" entrance animation, homepage headline mouse-proximity distortion, and all hover text-widening (buttons, menu links, FAQ questions, demo voice names, cards, calendar slots).
- Kept interactions: arrows sliding and colour changes on hover; section slide-up and wipe-in entrance animations.
- Hero call animation (right side of homepage hero, desktop only): sound-bar visual slowed ~3x, coherent neighbouring bars (one-voice feel); swells on speech, settles near-flat during pauses.
- Responsive: hero call animation hidden below small-laptop width — hero there shows only headline, intro text, buttons; animation doesn't run at all on those viewports.

## Decisions, constraints & rationale

- Workflow: user edits code directly on GitHub; changes are pulled/synced into Bolt. Bolt edits must reach GitHub before user edits there, or a sync can revert them.
- Deployment: Netlify builds from GitHub; live site only updates after a Netlify rebuild — Bolt-side fixes don't appear live until published.
- Voice backend: Supabase edge function (voice function) uses model "sonic-3.6"; redeployed from Bolt-side code to ensure the live Supabase version matches the repo. Supabase, not just Netlify, can be a deploy target for backend pieces.
- Build uses a fast browserless prerender (no headless browser); full build verified (33 pages generated). Custom page-checker script validates built pages and passed on the latest run.
- `.bolt/prompt` holds authoritative design/stack instructions; not restated here.

## Open questions & assumptions

- Unresolved: healthcare page meta description is 175 chars (may be truncated by Google); user hasn't confirmed whether to shorten it.
- Unresolved: hero animation on desktop after slowing — not yet reviewed post-publish; may need further tuning.
- Unresolved: hero animation removal on mobile/tablet not yet verified on real devices.
- Unresolved: Supabase voice function redeployment not yet confirmed working end-to-end by the user on a real call.
- Assumption: GitHub ↔ Bolt sync and Netlify deploys from the same repo remain the source of truth; Supabase functions are deployed from Bolt-side code.