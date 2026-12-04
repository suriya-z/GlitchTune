# Project memory

## Product intent & audience

- Node.js starter, scaffolded with vite-react; evolved into a real site (glitchtune.com) with ~33 static pages, including a healthcare page.
- Audience: end visitors of glitchtune.com; user works on content/SEO as well as code.

## Brand personality & voice

- Technical and direct; user communicates in brief, action-oriented requests.

## Visual design & UX direction

- Stack defaults: JSX + Tailwind CSS, React hooks, Lucide React icons; avoid extra UI/icon packages unless requested.
- Design expectation: beautiful, distinctive, production-quality UIs.
- Preference: no text expanding/stretching/zoom effects anywhere. Removed: heading "widen into place" entrance animation, homepage headline mouse-proximity distortion, and (latest pass) all hover text-widening — buttons, menu links, FAQ questions, demo voice names, cards, calendar slots.
- Kept interactions: arrows sliding and colour changes on hover so links still respond; section slide-up and wipe-in entrance animations.

## Decisions, constraints & rationale

- Workflow: user edits code directly on GitHub; changes are pulled/synced into Bolt rather than authored solely in Bolt. Bolt edits must reach GitHub before user edits there, or a sync can revert them.
- Deployment: Netlify builds from GitHub; live site only updates when Netlify rebuilds — Bolt-side fixes (including an earlier heading-animation fix) don't appear live until published.
- Build switched to a faster browserless prerender (no headless browser); full build verified (33 pages generated).
- A custom page-checker script validates all built pages; it passed on latest run.
- `.bolt/prompt` holds authoritative design/stack instructions; not restated here.

## Open questions & assumptions

- Unresolved: healthcare page meta description is 175 chars (may be truncated by Google); user hasn't confirmed whether to shorten it.
- Assumption: GitHub ↔ Bolt sync and Netlify deploys from the same repo remain the source of truth.