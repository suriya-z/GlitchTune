# Project memory

## Product intent & audience

- Node.js starter, scaffolded with vite-react; evolved into a real site (glitchtune.com) with ~33 static pages, including a healthcare page.
- Audience: end visitors of glitchtune.com; user works on content/SEO as well as code.

## Brand personality & voice

- Technical and direct; user communicates in brief, action-oriented requests.

## Visual design & UX direction

- Stack defaults: JSX + Tailwind CSS, React hooks, Lucide React icons; avoid extra UI/icon packages unless requested.
- Design expectation: beautiful, distinctive, production-quality UIs.
- Preference: no text expanding/stretching/zoom effects. The heading "widen into place" animation (headings starting narrow/faded, letter-stretch on entrance) and the homepage headline's mouse-proximity distortion have been removed. Section slide-up and wipe-in entrance animations are kept.
- Known remaining effect: buttons, menu links, FAQ questions, and some cards slightly widen text on hover; user hasn't decided whether to remove it.

## Decisions, constraints & rationale

- Workflow: user edits code directly on GitHub; changes are pulled/synced into Bolt rather than authored solely in Bolt.
- Deployment: Netlify builds the site from GitHub; live site updates only when Netlify rebuilds — local/Bolt builds don't change production.
- Build switched to a faster browserless prerender (no headless browser); dependencies installed and full build verified (33 pages generated).
- A custom page-checker script validates all built pages; it passed on latest run.
- `.bolt/prompt` holds authoritative design/stack instructions; not restated here.

## Open questions & assumptions

- Unresolved: healthcare page meta description is 175 chars (may be truncated by Google); user hasn't confirmed whether to shorten it.
- Unresolved: whether to also remove hover text-widening on buttons/links/FAQ/cards.
- Assumption: GitHub ↔ Bolt sync and Netlify deploys from the same repo remain the source of truth.