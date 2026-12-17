---
name: ui-design-flow
description: Take a mobile assignment (a Jira ticket or a written brief) to a clickable prototype in the app in five phases — understanding, research, user flow, three variants of key screens, finished prototype with every state — with the designer approving each phase. Use when the designer says "new assignment", "design X from this ticket", "continue the assignment <name>", "show me the prototype", "merge the assignment into main", or wants to go from a brief to a prototype.
---

# Assignment → prototype in the app, with the designer deciding

Claude does the volume (reading, research, variants, code); the designer makes the calls. Five phases, **one at a
time**, each ending at a checkpoint. Talk in the designer's language; files, routes and UI text are in English.

Build only with what the repository has: the library, `DESIGN_SYSTEM.md`, the design rules with their screen recipes (`docs/design-rules/default.md`, or `project.md` when `project.config.json` says so) and
the skills figma-to-prototype and prototype-to-figma. If something is truly missing, say so instead of building it.

## Files of an assignment
**Name** = the Jira key and title in lowercase kebab-case (`orb-142-trip-report`); without a ticket, 2–4 English words.
The same name is used for the branch (`git switch -c <name>` from `main`), the folders and the Figma page.
```
docs/research/<name>/
├── README.md          source, status, decisions, open questions, glossary, links
├── 01-user-story.md   phase 1
├── 02-research.md     phase 2
├── 03-user-flow.md    phase 3
└── 04-variants.md     phase 4
apps/mobile/src/app/<name>/        screens (routes)
apps/mobile/src/features/<name>/   made-up data, queries, parts of the screens
```
`README.md` is updated at every checkpoint. "Continue <name>": switch to its branch, read `README.md`, go on from its
status.

## Phase 1 — Understanding → `01-user-story.md`
1. Read the input. Jira: `getJiraIssue` with description, attachments, comments, linked pages and Figma links. Only
   read; never write to Jira.
2. Read the context: the sample app, the recipes, the component index, the Figma links.
3. Write: goal and success metric, user story and one sub-story per screen, scope in and out, acceptance criteria,
   **assumptions** (marked) and **open questions** (5–7, most important first). Name the platform constraints
   (iOS and Android, keyboard, back gesture, permissions, offline).

✋ The designer answers the questions and approves.

## Phase 2 — Research → `02-research.md`
1. Patterns in comparable mobile apps: Mobbin (`search_flows`, `search_screens`), otherwise web search. Name the apps.
2. The designer's inputs (analytics, reviews, support) summarised. Standards for the domain (regulation, accessibility).
3. Mark each claim **[FACT – source]** or **[ASSUMPTION]**. Never invent numbers, quotes or products.
4. Per screen: patterns, recommendation, **possible directions** for phase 3, risks.

✋ The designer confirms the findings fit reality.

## Phase 3 — User flow → `03-user-flow.md`
1. Happy path step by step, other branches, error states.
2. Edge cases, each with what happens or "not applicable": empty (first use, no results), validation, no connection,
   slow answer, permission denied, limits, pressing twice, leaving and coming back (app in background, unfinished
   form), first vs repeated use, large system text.
3. A Mermaid `flowchart` of the flow, errors styled apart. Show it rendered, not as code.
4. Screens table: screen, recipe, route, states, and a mark on **new and key screens** (candidates for variants).
5. Scenarios: `?state=` values that make each state reachable without code changes (`error`, `empty`, `slow`).

✋ The designer walks through the flow. Ask which screens get three variants (`AskUserQuestion`, multi-select).

## Phase 4 — Variants → screens + `04-variants.md`
1. Made-up data in `features/<name>/api.ts` like `features/expenses/api.ts`, realistic for the domain.
2. **Each chosen screen: three variants that differ in structure** (one long form vs steps vs a bottom sheet), never
   in colour or spacing. Each in its own file (`<screen>-variant-a.tsx` …), the route picks one from `?variant=a|b|c`
   (`useLocalSearchParams`). Parts shared by all go into one file so the choice keeps them.
3. All variants follow the rules; a variant that breaks one says so in `04-variants.md` with the ID.
4. The other screens once, enough to click through.
5. A screen `app/<name>/states.tsx` lists every screen and variant as `ActionItem`s that open them (it grows with the
   states in phase 5). Links also open from outside: `<scheme>://<name>/<screen>?variant=b` (the scheme is `app.scheme` in `project.config.json`).
6. Check: `npm run check`; every variant on the iOS Simulator in light and dark, screenshots.
7. `04-variants.md`: per screen a table (principle, pros, cons, link), your recommendation and why.

✋ Show the screenshots and links. The designer picks one variant per screen or a combination. Offer
**prototype-to-figma** to compare the variants in Figma.

## Phase 5 — Prototype
1. Keep the chosen variants, delete the others and `?variant`. Write the commit that still has them into
   `04-variants.md`.
2. Finish with steps 3–4 of **figma-to-prototype**: every state and scenario from `03-user-flow.md`, validation, the
   edge cases, the acceptance criteria, confirmations of destructive actions, toasts, copy; by the design rules.
3. `states.tsx` lists every state: title, one line on what it shows, how it comes up in real use. A link opens the
   state directly (`?state=`, or `?demo=` for states that normally need a tap, such as an open sheet).
   Open every link on the simulator and check it.
4. Checks: `npm run check`, a flow test in `app.test.tsx`, every screen in `a11y.test.tsx` (screen readers), iOS and Android, light and dark, large text, the worst
   case data (long names, zero, many). A problem inside a library component goes to `README.md` under "For the
   library", not fixed in the screen.
5. Check against the rules (design-rules skill) and list exceptions in `README.md`.

✋ Hand over: what was built, the states screen, what isn't covered, compositions that could become components. Then
git in plain words: pushed or not (GitHub Desktop → **Publish branch** / **Push origin**), pull request or not
(**Create Pull Request**). Ask whether to draw the prototype in Figma with **prototype-to-figma** (every state, on a
page named after the assignment).

## Rules
- **One phase at a time**; the next only after the designer's approval.
- End of every phase: 3–5 points on what was produced, one question for the decision, one line **Next step: …**.
  Update `README.md` and commit locally on the assignment's branch (`<name>: phase N …`). Never push.
- Name every assumption, in every phase.
- When the designer changes a key decision later, say which earlier files are out of date, update them, log it.
- The designer can skip a phase; write it in `README.md` with the risk.
