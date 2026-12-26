# Glitchtune: design

## Brief

- **Subject:** Glitchtune builds and runs AI voice agents that answer business phone calls.
- **Audience:** owners and operations leads at clinics, restaurants, dealerships, real-estate teams, call centers.
- **Job of the site:** get an intro call booked. Second: let a buyer hear the voice and see the price.
- **Stack:** the existing project (Vite, React 18, React Router, Tailwind for inner pages and widgets) plus GSAP and Lenis. No WebGL: the signature is one 2D line, cheap on a phone.
- **Assumptions:** the 340 ms pickup, 50+ languages, plan prices, sample calls and contact details are the client's own, taken from the live site. The timecodes in the sample call are illustrative.

## Concept card

```
Idea:        Glitch, then tune: every screen arrives as static and locks into a clean signal,
             the way the agent turns a call nobody answers into one that is answered.
Metaphor:    A radio tuner. The phone line is a signal; the page is the dial.
Signature:   The hero plays one call live, beside the headline: a line rings, the agent picks up,
             the two voices take turns on a waveform while the conversation types out, the
             calendar books the slot and the call lands in the CRM. Then the set glitches and
             retunes to the next caller (three sample calls on a loop). The cards stand in depth
             and turn with the pointer. Further down, scrolling the call stage plays one call
             from the first ring (static) to the logged order (voice).
Emotion:     Noise resolving. Relief: someone picked up.
Motion verb: Lock in, like a tuner finding a station. Fast arrival, no bounce.
Screenshot:  "Never miss a call" in black on the amber dial-lamp ground, the line crossing under it.
```

Anchor: the name. Glitch is the break in the signal, tune is the fix; the plans were first called
Static Fix, Full Glitch and System Overdrive (renamed Starter, Growth, Scale and Custom at the
client's request, for clarity). Move the concept to another company and the name stops explaining it.

Considered and dropped: "the whole site is one call with a running timer" (portable to any phone
product) and "a switchboard with patch cables" (retro for its own sake). The call idea survives as one section.

## System

**Palette** (three grounds, one ink pair)

| Role | Value | From |
|---|---|---|
| night (ground) | `#0a0a0a` | a dead line |
| paper (ink on night, ground for the index and prices) | `#f1efe9` | the printed scale of a dial |
| amber (accent on night, ground when tuned) | `#ffb800` | the client's brand colour, read as the dial lamp |
| muted | `#a5a199` on night, `#55524c` on paper, `#3a2b00` on amber | AA on each ground |
| line | ink at 18 to 26% | hairlines, dial ticks |
| curtain | amber | the retune between pages |

The ground and the ink are one pair of variables on `<html>`. The section crossing the middle of the
screen sets them, so every text on screen changes with the ground. Without motion each section paints its own.

**Type**

- Archivo variable (width 62 to 125, weight 100 to 900), self-hosted. The width axis is the tuning dial:
  wide and heavy is "in tune" (`wdth 118, wght 800` for the hero), narrow and light is "out of tune".
- Martian Mono 400 for data only: timecodes, the call clock, the setup status.
- Scale: mega 8.3vw, xl up to 5.25rem, l, m, body 16 to 18px. Display tracking -0.035 to -0.055em, leading 0.86 to 0.96.

**Grid and rhythm:** 12 columns, page margin 4.4vw. Headings start on column 1, supporting text sits on
columns 9 to 12. Rhythm: full-screen hero, split, sticky stage, full-bleed statement, index list, three
columns, four columns on a line, sticky aside with a list, split with a widget, footer poster.

**Shape:** controls are pills, surfaces are square. Rules are 1.5px in ink.

**Motion language:** one ease (`expo.out`, CSS `cubic-bezier(0.16, 1, 0.3, 1)`). Entrances 0.9s, UI 0.4 to 0.55s.

| Role | Treatment |
|---|---|
| Buttons | the fill sweeps across from the left like a dial; the label widens into tune; the arrow travels |
| Nav and index links | a station tick drops onto the signal line, or a needle marks the row |
| Text links | the underline withdraws, the arrow travels |
| Headings | letters tune in (random width and weight to the set value) |
| Signal line | swells from a flat line to a calm voice as it scrolls in, keeps speaking at rest. Static only on the 404 and under the page change; the client found static on scroll and near the pointer too jittery |
| Footer | none: the footer is still. Hover and focus change colour only |
| Page change | amber bands sweep across from alternating sides and off again; the lines jam while covered |

**Idle state:** the signal line never stops moving while it is on screen.

**Reduced motion:** no smooth scroll, no tuning, no scrub. Each line is drawn once, in tune; the call stage
lists the whole call; every section paints its own ground. `?motion=on` forces motion for a tab, for
previewing on a machine whose system has animations switched off.

## Composition

```
NAV       [ logo ]   [ Services v   Resources v   Pricing ]   [ Book an intro call ]
          [ the signal line: static still to read, a clean amber wave already read ]
          Services and Resources open an amber band under the bar: the pages as stations on a
          scale. Phone: the stations are a second row.
          Once the page leaves the top, the name folds away behind the mark (after telli.com's bar,
          at the client's request) and comes back at the top. The bar is three grid columns, so the
          stations do not move when it folds. The needle and tick-scale dial were replaced at the
          client's request.
          Phones of 400px and under show the menu button as the burger alone, and at 350px and under
          the name stays folded, so the logo never touches the call button.
HERO      [ Every call / answered. / Every lead / called. / By AI voice / agents. (amber) ]  [ the live call scene ]
          [ lead, one button (1-5) ]             [ phone card | calendar (paper) | CRM (6-12) ]
          The headline says what the buyer's phones look like afterwards; the lead says what Glitchtune is.
          The scene is composed at 620 by 600, scaled to its column and centred in it (`src/motion/scene.ts`).
          Phone: headline, lead, buttons, then the scene laid flat.
          No figures here: the pickup time, languages and price live further down.
VOICE     [ h2 (1-7)                              text + link (9-12)     ]
          [ ~~~ line ~~~ ]  [ five calls as ruled rows (1-5) | the sheet (6-12) ]
          Five calls a business gets or makes every week (support first, after-hours last), each on one
          of Cartesia's featured voices, with a level that evens out their loudness. The sheet: the
          call and its tone, the line, the voice's print, and the play button cut as the Glitchtune
          mark. (A slate line with take number, direction and time was tried and dropped.) While a voice
          speaks, its words come up in ink and the print is drawn from the live audio; it stays after.
          The emotion is sent with the line, never shown. Phone: the calls become pills over the sheet.
JOBS      paper: [ h2 (1-8) text (10-12) ]  index rows (1-6) | the row's sample call (7-12)
PRICING   paper: [ h2 | text ]  three columns, the middle one black
SETUP     paper, about one screen, still: [ label / h2 / text, centred ]
          [ 1 Analyze | 2 Build | 3 Integrate | 4 Launch ] pill tabs
          [ pictured card | pictured card ]  one on the lamp tint, one on stone, each with a small
          still of the work (a call flow, a sorted list, a script, a voice, the tools, the numbers,
          the four weeks, the live calls)
          [ short card | short card | short card | short card ] ruled off by hairlines
          Below 900px the pictured cards stack and the short cards are two to a row.
          The client asked for this after telli.com's "How telli works": the structure is the same
          kind (tabs over a ruled grid of cards); the words, pictures and palette are our own, and
          every line on a card comes from a fact already published on the site.
QUESTIONS [ sticky h2, link, tool marks (1-4) ] [ accordion (6-12) ]
BOOKING   [ h2, text, facts (1-5) ] [ booking widget (7-12) ]
FOOTER    still, no motion, one screen on a desktop. Night ground:
          [ h2, text, phone, email, button (1-4) ] [ Services | Resources | Company (6-12) ]
          [ Glitchtune, heavy, about three quarters of the measure, centred ]
          [ legal | back to the top ]
          Below 900px the lead block stands above the three columns and the name takes the full
          measure; below 560px the columns are two, the short groups stacked on the right.
404       [ The number you dialed is not in service ]  [ static, never tunes ]
```

## Logo

- **The mark:** a solid amber disc. Its left side is stepped like screen pixels (glitch), its right side
  a true curve (tune). One outline path: `Logo` in `src/components/SiteNav.tsx`.
- **Chosen from thirty** drawn concepts; wave lines, phone icons, speech bubbles, level bars and sliced
  letters were rejected as generic or derivative. The client picked it from the final five, as the plain disc (a version with a G cut into it was tried and dropped).
- **Small sizes:** the favicon (`public/favicon.svg`, and the 16 and 32 px PNGs) is the same disc on a
  rounded night tile; its two-unit steps still show at 16 px. The app icon is a full square; iOS rounds it.
- **No hover motion** on the mark: the earlier stretch-and-wave hover belonged to the old pulse line.
- The share image (`public/og.png`) is a 1200 by 630 capture of the home page's first screen. Retake
  it when the hero or the logo changes.

## Long reads: blog posts, privacy, terms, security, about

- One layout (`.lf` in `site.css`, contents list in `src/components/LongformToc.tsx`). The title runs from
  column 1 like every inner page. From 1024px the contents list stays in view on columns 1-3 and marks the
  section being read with an amber tick; the text sits on columns 5-11, about 75 characters a line.
  Narrower, it is one column with the contents in a box above the text.
- Every h2 in the body has an id; a page passes its contents as `[id, label]` pairs (documents build them
  from their section headings).
- These pages lay out all their sections up front (no `content-visibility: auto`), so a contents link lands
  on its heading; `scrollToTarget` re-measures the page before every in-page jump.
- Replaced at the client's request: a single 768px column centred on the page, which left wide empty margins.

## Footer: compact and still

The client's brief, after five rejected footers (generic columns; a tuning scale; a field of signal
lines; a spectrum of bars; two screens of poster type): no animation, one screen, no list of the
home page's sections, and a reference picture to follow in spirit: a lead block on the left, three
short columns of pages, the name large underneath, all on the night ground.

- **No motion.** No driver, no canvas, no scroll reveal, no keyframes, no transitions. Hover and
  focus change colour, at once. Do not add motion here without the client asking for it.
- **One screen.** About 680px tall at 1340px wide. Anything added has to keep it there.
- **The index lists pages only:** Services (five), Resources (FAQ and the two comparisons), Company
  (Pricing, Blog) and one link to the voice demo. The home page's sections are not listed.
- **Type:** the h2 and the name are both Archivo (the h2 was a serif italic until 2026-12-26). The name
  is Archivo at its normal width, weight 900, in the logo's own capitalisation. The wide capitals
  the rest of the site uses for display are not used here: the client rejected them in the footer.
- The name is fitted with container units (`100cqw` over its width in em, 5.24). If the name's
  setting changes, measure it again and change the divisor.
- Phone and email stand in the lead block with the button, not in a column of their own.
- The codebase has no social links, so none are shown.

## Solutions: one template, eighteen pages

- `/solutions` is the index; `/solutions/<industry>` (12) and `/use-cases/<use case>` (6) share
  one page (`src/pages/Solution.tsx`), written in the site's own system, not the Tailwind island.
  Names and one-liners are in `src/data/solutionLinks.ts` (the nav and index load these), the
  pages' content in `src/data/solutions.ts`.
- A page: hero (night) with the line's photograph and what one call left behind; four tiles of the
  calls on that line (paper); one call as a conversation with the hand-off rule (night); questions
  (paper); three more solutions (night).
- The image of every solution is a photograph generated with Higgsfield (Soul Cinema, 3:4):
  quiet editorial architecture in low golden light, at most one blurred passer-by, no text.
  `public/solutions/<slug>.webp` (1200x1600, hero) and `<slug>-card.webp` (640x480, cards).
  The prompts are in `higgsfield-prompts.md`.
- Copy states only what the rest of the site states (FAQ, plans, service pages). No measured
  results are quoted on these pages.
- Nav: Solutions is a fourth station; its band is two short lists (industries, use cases).
- A new page needs an entry in both data files, in `scripts/generate-routes.js`,
  `scripts/prerender.js` and `public/sitemap.xml` (the host serves a 404 for a route with no file).

## Demo page

- Laid out on the full grid like the solution pages (`src/pages/Demo.tsx`, `.hear` in `site.css`), at the client's
  request: the earlier 768px column in the middle left wide empty margins.
- First screen: the title across the page, then one agent to call (1-4) beside a picture of the diary it writes in
  (5-12). It has one button. The general agent, the phone line and the five voices follow as three ruled columns.
- The diary picture (`public/images/dental-diary.webp`) is a capture of the dental agent's own screen after a scripted
  call. Retake it when that screen changes.
- Do not name the suppliers behind the agent on this page.

## Removed at the client's request

- The scroll-played sample call ("One call, start to finish") and the amber statement ("Never miss
  a call"): the client found both useless. The voice demo now runs straight into the jobs index.
- The "Stop card fraud" row of the jobs index.
- The hero has one button, "Talk to the agent", which starts the live call in the browser (it was "CALL NOW",
  which read as dialling a phone). The free test agent is a text link beside it, and the nav button for it is
  outlined, so the first screen has one main action.

## Genericness test

Changed after asking "would a generic model land here?": Geist replaced by Archivo used on its width
axis; the dark page with one amber accent became three grounds with amber as a full field; three equal
price cards became a ruled table with one black column; fade-up reveals became letter tuning; the
progress bar became the dial's needle.

## Decisions

- No loader: a product page should be readable at once. The hero headline is real text from the first paint.
- No WebGL and no cursor follower. The hero scene is DOM cards on one GSAP timeline; two earlier heroes (a field of lines, a WebGL glitch wall of type) were rejected by the client as "background animation".
- The hero scene's callers and lines are illustrative samples. Under reduced motion the scene plays in steps (nothing flies, shakes or turns) and has a pause button.
- On `localhost` motion is always on, so previews on a machine with system animations off still move; `?motion=off` turns that off.
- No full-screen menu: the nav is three stations (Services, Resources, Pricing). A mouse opens a band by resting on it, touch and keyboard by pressing; Escape closes it and returns focus.
- Without motion the bands open without animation. The setup section is tabs and has no motion of its own.
- Accessory removed in the last pass: fade-up reveals on supporting paragraphs. Only the hero reveals; everything else is on the page when it arrives.
- Letters tune inside boxes of their final width, so the animation moves nothing around it (layout shift 0.003). On phones the headings below the fold tune word by word.
- The ground changes through one fixed layer (`#ground`), a paint only. The ink variables switch in one step.
- The 404 line is pinned to static (`data-fixed="0"`); the hero and inner-page lines are pinned in tune after the intro.
- The inner pages keep their Tailwind layouts; they take the new type, the tuner nav, the footer and the page transition.
