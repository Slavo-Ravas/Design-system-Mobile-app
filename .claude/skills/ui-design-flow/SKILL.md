---
name: ui-design-flow
description: Take a mobile design assignment (a Jira ticket or a written brief) from understanding to a clickable prototype in the app in five phases — understanding (user story), research (patterns, facts vs assumptions), user flow (Mermaid, edge cases, screens and states), three distinct variants of the key or new screens, and the prototype with every state on its All states screen — stopping at a checkpoint after each phase for the designer to decide. Every assignment gets one English name, its own git branch and the same set of files in docs/research/<name>/ and apps/mobile/src/app/<name>/. Use when the designer says "new assignment", "design X from this ticket", "continue the assignment <name>", "show me the prototype", "merge the assignment into main", or wants to go from a brief to a prototype.
---

# Assignment → prototype in the app, with the designer deciding

Claude does the volume (reading, research, variants, code); the designer makes the calls (direction, approval, domain
knowledge). Five phases, **one at a time**, each ending at a checkpoint. Talk to the designer in their language; every
file, folder, route, document and UI text is **in English**.

Build only with what the repo already has: the library (`@vacuumlabs/mobile-ui`), `DESIGN_SYSTEM.md`, the design rules
with their screen recipes, `scripts/new-prototype.mjs` and the `figma-to-prototype` / `prototype-to-figma` skills.
Don't add components, scripts, templates or checklists for an assignment. If something is truly missing, say so
instead of building it.

## Files of an assignment
**Name = the ticket.** Every assignment is named after its Jira ticket: the key and the ticket's title in English
kebab-case, lowercase (`orb-142-trip-report`). Without a Jira ticket (a written brief), derive the name from the
assignment itself: what it is about in 2–4 English words (`trip-report`). The same name is used everywhere: the
research folder, the prototype's folders, the git branch and the Figma page (`prototype-to-figma`).

**Git branch.** Every assignment is built on its own git branch with the assignment's name, created from `main` at the
start (`git switch -c <name>`; switch back to it when continuing). Commit only there, never on `main`. The designer
pushes the branch from GitHub Desktop; it is merged into `main` only when the designer asks (a pull request, or a
local merge; see the phase 5 checkpoint).

```
docs/research/<name>/
├── README.md          index: source, current phase, decisions, open questions, glossary, links
├── 01-user-story.md   phase 1 Understanding
├── 02-research.md     phase 2 Research
├── 03-user-flow.md    phase 3 User flow
└── 04-variants.md     phase 4 Variants: comparison and choice
apps/mobile/src/app/<name>/        the prototype's screens (routes), _layout.tsx with its tools, states.tsx
apps/mobile/src/features/<name>/   states.ts (every state, screens with variants), made-up data, the prototype's own parts
```
`node scripts/new-prototype.mjs <name>` creates `README.md`, the screens folder (with `_layout.tsx` and an empty
`states.tsx`) and the data folder at the start; the screens themselves come in phase 4. A prototype is a folder of screens in the one app, not an app of its own (`DESIGN_SYSTEM.md` 1.2), and its
screens open without signing in.

`README.md` is written in phase 1 and updated at every checkpoint:
- **Source:** Jira key and link, or "written brief" with the date.
- **Status:** current phase and whether it waits for the designer.
- **Decisions:** what the designer approved or chose, with the date.
- **Open questions** and **skipped phases** (with the risk).
- **Glossary:** the domain's terms (rule W-05).
- **Files:** links to the documents and the screens; in phase 5, how to open it and the state links.

## Starting or continuing
- A new assignment: take the name from the ticket (above), confirm it with the designer, create the git branch, run
  `node scripts/new-prototype.mjs <name>`, start phase 1.
- **Look and templates:** in a project (not the base), read `theme.restyle` and `designRules.ownTemplates` in
  `project.config.json`. If either is missing, ask the two questions of the **new-project** skill (step 5) once, write
  the answers down and commit them on `main` before creating the branch, so every assignment sees them. Neither answer
  is a blocker: don't send the designer to restyle or design templates first.
- "Continue" or the name of an existing assignment: switch to its git branch, read its `README.md` and continue from
  the status there. Re-read the documents of the finished phases before the next one.

## Showing the prototype
When the designer says *"Show me the prototype"* (and at the checkpoints of phases 4 and 5):
1. `attach` the iOS Simulator panel first. If the development app isn't installed or the native part changed
   (`app.json`, a new native package), build it: `npm run ios` (minutes). Otherwise make sure Metro runs
   (`npm run start -w mobile` in the background) and the app is open.
2. A new prototype folder is seen only after the app reloads: close it and open it again.
3. Open `<scheme>://<name>/states` (`app.scheme` in `project.config.json`) with `open_url`: the All states screen.
   Take a screenshot and tell the designer how to move around: the small layers button at the right edge of every
   screen opens a sheet with the A / B / C switch (on screens with variants) and every state; Back.

## Phase 1 — Understanding → `01-user-story.md`
1. **Read the input.**
   - Jira ticket: read it with the Atlassian tools (`getJiraIssue`): description, attachments, comments, linked
     Confluence pages, Figma links. Only read; never write to Jira.
   - Written brief: the text and anything attached.
2. **Read the context:** the template screens (`docs/templates.md`), other prototypes in `apps/mobile/src/app/` and
   assignments in `docs/research/`, the component catalogue (`DESIGN_SYSTEM.md` §3), Figma links from the input.
3. **Write the user story:** context and goal, success metric, user story and sub-stories (one per screen), scope in /
   out, screens and requirements, acceptance criteria, then **assumptions** (marked as such) and **open questions**
   (5–7 at most, most important first).
4. Check that it covers goal and metric, scope, users, constraints (technical, legal, time) and the platform: iOS and
   Android, keyboard, back gesture, permissions, offline, large system text.

✋ **Checkpoint:** the designer answers the questions and approves the user story. Update the document with the answers.

## Phase 2 — Research → `02-research.md`
1. **Patterns:** Mobbin (`search_flows`, `search_screens`) for comparable mobile apps, otherwise web search. Name the
   apps and flows you looked at.
2. **Inputs from the designer:** analytics, reviews, support tickets — summarise them.
3. **Standards for the domain:** regulation (e.g. PSD2/SCA in payments), accessibility, security, the platforms'
   guidelines where they matter (permissions, notifications).
4. Mark every claim **[FACT – source]** or **[ASSUMPTION]**. Don't invent numbers, quotes or products.
5. Structure: summary of what the best do, then screen by screen: patterns (where, why), recommendation, **possible
   directions** (the raw material for phase 3), risks.
6. Don't prepare interview or usability-test scripts (out of scope).

✋ **Checkpoint:** the designer confirms the findings match reality.

## Phase 3 — User flow → `03-user-flow.md`
1. **Happy path:** the main route step by step, from the entry point to the goal.
2. **Other branches:** alternative routes and error states.
3. **Edge cases:** go through the whole list and write for each what happens, or "not applicable": empty states
   (first use / no results) · validation errors · no connection · slow answer · permission denied (role, the system's
   permission) · limits (counts, amounts, lengths) · pressing twice · leaving and coming back (app in the background,
   unfinished form, expired session) · first use vs repeated use · large system text. Behaviour follows
   `DESIGN_SYSTEM.md` §4 and the rules B-…
4. **Mermaid diagram** of the whole flow (`flowchart`); branches and errors visually distinct (a `classDef` for
   error nodes). Show it to the designer rendered, not as code: render it in the Browser pane (a new tab,
   `javascript_tool` imports `https://esm.sh/mermaid@11/dist/mermaid.esm.min.mjs`, renders the source and puts the
   SVG in the page).
5. **Screens table:** screen, screen recipe of the design rules (`R-01` Sign-in … `R-06` Settings, or "none"),
   English route (`/<name>/report`), states (default, loading, empty, error, success, disabled and any others the
   flow needs), and a mark on the **new and key screens** as candidates for variants.
6. **Scenarios:** the `?state=` values that make the states and edge cases reachable without code changes (e.g.
   `error`, `save-error`, `first-use`, `worst`), each with one line on what it shows. Phase 5 builds exactly these.

A small assignment (one screen) gets a short flow: a few nodes in the diagram, the states and the edge cases. Don't
skip the diagram.

✋ **Checkpoint:** the designer walks through the flow and adds domain knowledge. In the same checkpoint **ask which
screens get three variants**: offer the marked candidates (`AskUserQuestion`, multi-select) and record the choice in
`README.md`.

## Phase 4 — Variants → `apps/mobile/src/app/<name>/` + `04-variants.md`
1. Made-up data in `features/<name>/api.ts` like `features/expenses/api.ts`: realistic for the domain, with a delay so
   loading shows (`DESIGN_SYSTEM.md` 1.4). English routes.
2. **Every chosen screen: three variants that differ in structure or approach**, not in colour or spacing (e.g. one
   long form vs steps vs a bottom sheet). Base them on the directions from the research and the screens table.
   - Each variant is its own file, `features/<name>/<screen>-variant-a.tsx` / `-b` / `-c`, rendered by the route from
     `?variant=a|b|c` (`useLocalSearchParams`; default `a`).
   - Only library components and tokens (`DESIGN_SYSTEM.md` §2–3). The theme is the brand: no other fonts, colours
     or "make it look better" skills.
   - All three follow the design rules that apply (`design-rules.mjs --active`): they differ in structure, never in
     spacing, type, colour or density. Start each from its recipe's template screen. A variant that needs to break a
     rule says so in `04-variants.md` (rule ID and why).
   - Parts that are the same in every variant go into one shared file, `features/<name>/<screen>-sections.tsx`, so
     the variants differ only where the choice is and the chosen one keeps them in phase 5.
   - Default state with realistic data is enough here; states come in phase 5.
3. The other screens of the flow: one version, enough to click through to the chosen screens.
4. **In this first version already:**
   - the **variant switch**: list every screen with variants in `variantScreens` of `features/<name>/states.ts`
     (paths such as `/<name>/report`). The prototype's one button (`lib/prototype-tools.tsx`, drawn by its
     `_layout.tsx`) then shows `A` / `B` / `C` at the top of its sheet on those screens;
   - the list of states, `states` in the same file, listing for now every screen and variant. The sheet and the
     **All states** screen (`states.tsx`) both show it. Phase 5 adds the states.
5. Check: `npm run check`, then every variant on the iOS Simulator in light and dark (the simulator's
   `set_appearance`); share the screenshots.
6. `04-variants.md`, per screen: a table of the variants (principle, pros, cons, who it suits, link with
   `?variant=`), then your recommendation and why. The decision is the designer's.

✋ **Checkpoint:** show the prototype (above), list a **link to every variant** (`<scheme>://<name>/report?variant=b`,
one line per screen and variant with its principle), and say that the layers button at the right edge opens the variant
switch and every state. The designer picks one variant per screen, or a combination (say what is taken from which).
Offer to put the variants into Figma with the `prototype-to-figma` skill if they want to compare them there.

## Phase 5 — Prototype → `apps/mobile/src/app/<name>/`
1. Keep the chosen variants, delete the others, the `?variant` param and the entries in `variantScreens`
   (`features/<name>/states.ts`). Write the
   commit that still has them into `04-variants.md` so they can be restored.
2. Finish the flow with steps 3–4 of the `figma-to-prototype` skill: every state (loading, empty, error, success),
   the `?state=` scenarios listed in `03-user-flow.md`, form validation, the branches and edge cases from
   `03-user-flow.md` and the acceptance criteria from `01-user-story.md`, destructive actions with confirmation, copy,
   all by the design rules (behaviour `B-…`, formatting `F-…`, copy `W-…`). Check the finished screens against the
   rules ("Checking a design against the rules" in the `design-rules` skill) and list exceptions in `README.md`.
3. **The All states screen** (built in phase 4; add every state now):
   - Every state opens from a link. Data states are `?state=` scenarios of the made-up data. States that normally
     need a tap (an open sheet, a validation error, a toast, a loading button, an expanded section) get `?demo=<value>`:
     the screen reads it with `useLocalSearchParams` and takes its initial state from it (the sheet open, the draft).
     Key the screen by `${state}-${demo}` so a new link starts it fresh.
   - `states` in `features/<name>/states.ts` lists every screen and state from `03-user-flow.md`, grouped by screen (a `Text variant="large"`
     heading per screen): title, one line on what it shows and how it comes up in real use. A row opens its state
     directly; never "then tap X".
   - Open every link on the simulator and check its state appears.
4. Checks: `npm run check`, a flow test in `app.test.tsx`, every screen in `a11y.test.tsx`
   (`node scripts/a11y-check.mjs`), iOS and Android, light and dark, large text, the worst-case data (long names,
   zero, many). A problem inside a library component isn't fixed in the prototype: list it in `README.md` under
   "For the library".
5. **Visual check against the template screens** (short): open the screen and its recipe's template screen (`R-…`)
   on the same simulator and compare: screen padding and gaps, row and control heights, heading sizes, visual weight
   (how much is bold, filled or coloured). Measure from the code and the inventory (`scripts/screen-inventory.mjs`),
   don't judge from one screenshot. Fix every difference before the hand-over, or list it in `README.md` as an
   exception the designer approved.
6. Update `README.md`: how to open it (*"Show me the prototype"*, `<scheme>://<name>/states`), the scenarios with
   their links.
7. **Git before the hand-over:** remove every helper folder you created (git worktrees: `git worktree list`, then
   `git worktree remove <path>` for yours; never the main folder). Then check where the branch stands:
   `git status -sb` (pushed? ahead of `origin/<name>`?) and `git branch --merged main` / `git log main..<name>`
   (merged into `main`?).

✋ **Checkpoint:** show the prototype and hand over: what was built, the All states screen, what isn't covered,
compositions that could become library components. Then **Git:** say in plain words whether the branch is pushed and
whether it is merged into `main`, and what to do next:
- **Not pushed:** GitHub Desktop → **Publish branch** (or **Push origin**).
- **To share it or have it reviewed on GitHub:** open a pull request (GitHub Desktop → **Create Pull Request**), and
  merge it there when approved.
- **Only for yourself, no review needed:** a local merge into `main` is enough; do it only when the designer asks
  (*"Merge the assignment into main"*: `git switch main && git merge <name>`), then they push `main`.
- **After a merge** (either way): a pull request isn't needed any more; switch to `main` and delete the branch
  (GitHub Desktop → Branch → Delete; also on GitHub if it was pushed).
Ask whether the client may see the prototype. Only on a yes set `ready: true`, `start` (its first real screen) and
`description` (one sentence for the client) in `apps/mobile/src/features/prototypes.ts`; sending it is
`docs/client-testing.md`.

Always ask whether to redraw the prototype in Figma with `prototype-to-figma` so the designer continues there; it
redraws **every state of the All states screen**, not only the default, on a page named after the assignment, one section per flow of
`03-user-flow.md`, in the
project's Figma file (it asks whether to draw light, dark or both). End with one line **Next step: …**.

## Rules
- **One phase at a time.** Don't start the next phase without the designer's explicit approval at the checkpoint.
- **End of every phase:** 3–5 points on what was produced, one clear question for the decision and one line
  **Next step: …** naming the single next action (e.g. "Answer the questions above", "Pick a variant per screen").
  Point to GitHub Desktop (**Publish branch** / **Push origin**) for pushing, never a git command. Update `README.md`
  and commit locally on the assignment's branch (`<name>: phase N …`). Never push.
- **Facts vs assumptions:** name every assumption, in every phase, not only in research.
- **Design rules:** every screen follows the rules that apply (default or the project's). Say which set it is in
  phase 1. A decision no rule covers: ask, and list it in `README.md` as a candidate rule for the `design-rules` skill.
- **Going back:** if the designer changes a key decision later, say which earlier files are now out of date, update
  them before going on, and log it in `README.md`.
- **Skipping:** the designer can skip a phase ("skip research"); write it in `README.md` with the risk it brings.
- **Missing tools** (Mobbin, Jira, Figma): go on without them and say what that leaves out.
- **Out of scope:** problem statement workshops, interview and test scripts, evaluating tests, hand-over to
  development.
