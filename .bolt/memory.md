# Project memory

## Product intent & audience

- Starter project built on Node.js runtime (Chrome's V8 engine), scaffolded with vite-react.
- Target audience: developers starting a new React + Vite project who want a polished, production-worthy baseline rather than a generic starter.

## Brand personality & voice

- Technical and direct in responses; user communicates in brief, action-oriented requests.

## Visual design & UX direction

- Stack defaults: JSX + Tailwind CSS, React hooks, Lucide React icons.
- Design expectation: beautiful, distinctive, non-cookie-cutter UIs suitable for production.
- Avoid installing additional UI theme/icon packages unless explicitly requested.

## Decisions, constraints & rationale

- Code is authored and updated inside Bolt; Git/GitHub is managed via Bolt's native GitHub integration rather than manual CLI pushes.
- Repos created through Bolt default to private.
- `.bolt/prompt` contains authoritative global design and stack instructions; not duplicated here.

## Open questions & assumptions

- Assumption: user will complete GitHub connection via the Bolt UI rather than through code-level Git operations.
- Unresolved: repository name not specified by user; Bolt will prompt for it during repo creation.
- Unresolved: whether user wants the repo to remain private or switch to public after creation.