# Project memory

## Product intent & audience

- Node.js starter, scaffolded with vite-react; evolved into a real site (glitchtune.com) with ~33 static pages, including a healthcare page and an AI receptionist blog post.
- Audience: end visitors of glitchtune.com; user works on content/SEO as well as code.
- Site includes voice functionality powered by a Supabase edge function (part of the live stack).

## Brand personality & voice

- Technical and direct; user communicates in brief, action-oriented requests.

## Visual design & UX direction

- Stack defaults: JSX + Tailwind CSS, React hooks, Lucide React icons; avoid extra UI/icon packages unless requested.
- Design expectation: beautiful, distinctive, production-quality UIs.
- Preference: no text expanding/stretching/zoom effects anywhere (heading widen-in, mouse-proximity distortion, and all hover text-widening removed earlier).
- Kept interactions: arrows sliding and colour changes on hover; section slide-up and wipe-in entrance animations.
- Homepage wave animations: originally many; trimmed to three — the first two (below the hero and below the voice demo) and the last (before the demo booking section). Middle waves removed and inter-section spacing tightened so removed waves don't leave empty gaps (jobs, pricing, how-it-works, questions sections now sit closer together).
- Hero call animation (homepage hero, desktop only): sound-bar visual slowed ~3x, coherent neighbouring bars; swells on speech, settles near-flat during pauses.
- Small screens (tablet/phone), where animation is hidden: hero text is centred — headline, intro, "CALL NOW" button mid-screen, no empty right column. Full-width headline sized separately for tablets vs phones. "Line open, answering 24/7" tag above headline with pulsing amber dot; soft amber glow behind the text. Tag/glow only on smaller screens; desktop unchanged.

## Decisions, constraints & rationale

- Workflow: user edits code directly on GitHub; changes are pulled/synced into Bolt. Bolt edits must reach GitHub before user edits there, or a sync can revert them.
- Deployment: Netlify builds from GitHub; live site only updates after a Netlify rebuild — Bolt-side fixes don't appear live until published.
- Voice backend: Supabase edge function uses model "sonic-3.6"; redeployed from Bolt-side code to keep live Supabase version matching the repo.
- Build uses a fast browserless prerender (no headless browser); full build verified (33 pages generated). Custom page-checker script validates built pages.
- `.bolt/prompt` holds authoritative design/stack instructions; not restated here.

## Open questions & assumptions

- Unresolved: new homepage wave removal + tightened spacing not yet reviewed in a browser after publish.
- Unresolved: new centred tablet/mobile hero layout (glow, tag, sizing) not yet reviewed on real devices after publish.
- Unresolved: desktop hero animation tuning not yet reviewed post-publish.
- Unresolved: healthcare page meta description is 175 chars (may be truncated by Google); user hasn't confirmed whether to shorten it.
- Unresolved: Supabase voice function redeployment not yet confirmed working end-to-end on a real call.
- Assumption: GitHub ↔ Bolt sync and Netlify deploys from the same repo remain the source of truth; Supabase functions are deployed from Bolt-side code.