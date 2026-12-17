---
name: sync-from-figma
description: Bring a designer's changes from the project's mobile Figma library into the code — tokens (colours, radius, type, shadows), components whose look or properties changed, and new components (built with spec, stories, tests and Code Connect) — then refresh the specs, Code Connect, the Figma snapshot and descriptions, and compare with Figma on the iOS and Android simulators. Use when the designer says "sync from Figma", "I changed X in Figma", "bring my Figma changes to code".
---

# Sync the code from Figma

Figma decides **how things look**, the code **how they behave** (`CLAUDE.md`). This skill brings the look in and
keeps the mapping consistent: props, specs, Code Connect templates, the snapshot, descriptions. Talk to the designer in
plain words; they approve, you run the commands.

Before a larger sync run **check-figma** (or offer it): it finds raw values, redrawn components and badly named
variants that should be fixed in Figma first. Keep `use_figma` results in the scratchpad. Work on a new branch
(`git switch -c sync-<date>`), never on `main`.

Read first: `CLAUDE.md` (Changing the library, Component specs and Figma descriptions), `FIGMA-FIXES.md` (differences
that are on purpose: the code stays).

## 1. Tokens
Inside `packages/mobile-ui`, as in `CLAUDE.md` → Changing the library → Tokens:
1. `node scripts/figma-tokens.mjs script`, run the printed code with `use_figma`. `same: true` → nothing to do.
2. Otherwise save the result and `node scripts/figma-tokens.mjs merge <file>`. It lists what changed. A new group
   (`unknownGroups`) is decided in `scripts/figma-tokens.template.js` first.
3. `npm run build:theme`. A new token stops it until you add it to `SAME_NAME`, `RENAMED` or `LEFT_OUT` in
   `scripts/build-theme.mjs` and describe its purpose in `tokens/token-purposes.json` (what it is for, never its
   value; ask the designer when the name doesn't say).
4. Note what changed (brand colour, radius, a text size) for the summary. Never edit the generated files.

## 2. What changed in the components
1. **Properties and new components:** the check-figma report (`PROPERTIES`, `NEW`, `DELETED`). Run it if it wasn't run
   for this sync.
2. **Which components changed at all:** inside `packages/mobile-ui`, `node scripts/figma-fingerprints.mjs --script`,
   run the printed code with `use_figma` on the project's file (it only reads), save the result and
   `node scripts/figma-fingerprints.mjs --compare <file>`. It prints `CHANGED <name>: design` or `… component
   properties` and `MISSING IN FIGMA` for deleted or redrawn components; `--detail <name>` and `--diff` show what
   changed in one. Measure only those in the next step. After the sync, `--save` the result as the new baseline.
3. **Look:** read every changed specimen again. Inside `apps/mobile/scripts/figma-compare`:
   `node figma-read.mjs script <40 ids at most>` for each part of the ids in `figma.json` (about 4 calls), run each
   with `use_figma`, save each result and `node figma-read.mjs save <file>`. It prints `CHANGED <id> <component>` for
   every specimen whose size, colour, type, radius, stroke or shadow is different. `git diff figma.json` shows how.
   Colours come as `light|dark`; a value ending in `!` is not a variable (check-figma reports it).

Show the designer the list and confirm the scope before editing many components. **A large sync runs in rounds**,
each ending with the designer's review: tokens and properties → look → new components → descriptions in Figma. Skip
empty rounds; say at the start which rounds this sync has.

## 3. Look changes
For each changed component:
1. `get_design_context` and `get_screenshot` on the changed node. Compare with the classes in
   `packages/mobile-ui/src/components/<name>/`.
2. Change only what differs: size, padding, gap, radius, which token a fill, border or text uses, children. Token
   classes only. A colour new in Figma must first exist as a token (step 1). Keep the rules for components in
   `CLAUDE.md` (border takes space, minimum heights, 48 touch area, line height 20 on one-line text).
3. Compare on the simulators, as in `CLAUDE.md` → Changing the library → Compare with Figma: start `node apps/mobile/scripts/figma-compare/recv.mjs`
   in the background, open the app, then `bash apps/mobile/scripts/figma-compare/run.sh ios light <ids>` and the same
   for `dark` and for `android`. It prints only differences. Fix them, or list them in `FIGMA-FIXES.md` with the
   reason when they are on purpose.
4. Look at the component's compare screen (`apps/mobile/src/app/compare/`) in light and dark and take a screenshot
   for the review.

## 4. Property changes (variants, switches, texts, instance swaps)
1. Map the property to a prop (`CLAUDE.md`: camelCase, `Show X` + `X` → one optional prop, lowercase values).
   A new variant value becomes a new value of the prop; a renamed property renames the prop only if the meaning changed.
2. Update the component, its `.stories.tsx`, `.test.tsx` and `<name>.figma.ts` (keep its `url=` line).
3. Update the spec `README.md` (props table, allowed values, Figma variants), raise `spec-version`.
4. Refresh the snapshot inside `packages/mobile-ui`: `node scripts/figma-components.mjs script`, run it with
   `use_figma`, save the result and `node scripts/figma-components.mjs save <file>`.
5. If it matters for choosing the component, update the table in `CLAUDE.md` and the hand-written
   `docs/figma-guidelines/` files that mention it.

## 5. New components
For each `NEW` item from check-figma, in this order. Follow `CLAUDE.md` → Changing the library (New component, Rules for components) and
Component specs. Read the component before estimating: variants, parts, behaviour.

### 5.1 Is it really new?
1. Get the Figma link (check-figma prints it as `NEW …`). `node-id=26838-2680` is node `26838:2680`.
2. Read it: `get_design_context`, `get_metadata`, `get_screenshot` in light and dark (the variable modes).
3. Look in `packages/mobile-ui/docs/components.md`. If an existing component or a composition of them covers it,
   say so before building. If it is a web pattern (hover, tables, pagination), warn the owner (`CLAUDE.md`).
4. Estimate only after reading it: number of variants and properties, parts, behaviour (keyboard, sheet, gestures).

### 5.2 Build
1. Start from the `uniwind` version in React Native Reusables if one exists, then restyle it with token classes.
2. Create `packages/mobile-ui/src/components/<name>/` with:
   - the component: props from Figma properties (camelCase, lowercase values, `Show X` + `X` → one prop), pressed and
     focus in code, `disabled`/`loading` as props, role, label and state for screen readers, 48 × 48 touch area,
     minimum heights, reduced motion;
   - `<name>.stories.tsx` with every variant and state;
   - `<name>.test.tsx`;
   - `README.md`, the spec: copy the format of `button/README.md`; frontmatter `figma-node` = the node id, `group` =
     one of `GROUPS` in `scripts/figma-guidelines.mjs`, `spec-version: 1`;
   - `<name>.figma.ts`, the Code Connect template, copied from a similar one (keep the file's `url=` line format).
3. Export it from `src/index.ts`. Add it to the groups table in `CLAUDE.md` and, when it helps picking, the
   "Choosing" table.

### 5.3 Snapshot and docs
Inside `packages/mobile-ui`:
1. `node scripts/figma-components.mjs script <node id>`, run it with `use_figma`, save the result,
   `node scripts/figma-components.mjs save <file>`.
2. `npm run build:docs` (components index, descriptions, guidelines catalogue). A description over the limit means
   the spec is too long: shorten the spec, not the output.
3. `npm run check` until it passes. `check:specs` prints what differs between spec, code and Figma.

### 5.4 Measure against Figma
1. Add specimens to `apps/mobile/src/app/compare/measure.tsx`, one `['<variant node id>', <width in Figma or 0>,
   <element>]` per variant, as the others.
2. Read them from Figma: inside `apps/mobile/scripts/figma-compare`, `node figma-read.mjs script <variant ids>`, run
   with `use_figma`, save, `node figma-read.mjs save <file>`.
3. Add the component to the closest compare screen (`apps/mobile/src/app/compare/`) the way its Figma page shows it.
4. Start `node apps/mobile/scripts/figma-compare/recv.mjs` in the background, open the app on the iOS Simulator and an
   Android emulator, run `bash apps/mobile/scripts/figma-compare/run.sh ios light <ids>` and also `dark`, `android`.
   Fix the differences, or write the ones on purpose into `FIGMA-FIXES.md`.

## 6. Regenerate and check
```bash
npm run build:docs
npm run check
```
Fix failures in the code, never by switching a rule off or editing a generated file. If a spec changed, the Figma
descriptions now differ: with the owner's yes, save a Figma version (`save_file_version`), run
`node scripts/figma-docs.mjs script` with `use_figma` (it returns the changed ones as `textDiffers`), then
`node scripts/figma-docs.mjs script <those ids>` (in parts if it says so), read them back and log the change in
`docs/figma-changes.md`. Commit locally in small commits (tokens, then each component). Never push.

## 7. Review with the designer
Run **review-sync**: one page with the theme changes and each changed component, which the designer approves.

## 8. Hand over
Tell the designer briefly: what changed in the tokens, which components were updated (and which not, and why), the
screenshots, what is left in `FIGMA-FIXES.md`. Then what only a person does, only what applies:
- push the branch and open a pull request: GitHub Desktop → **Push origin**, **Create Pull Request**;
- publish Code Connect: only when a `*.figma.ts` changed. On the owner's request start
  `bash packages/mobile-ui/scripts/figma-publish.sh` in the Terminal panel; it asks for the token in a macOS window;
- upload the guidelines in Figma: only when `docs/figma-guidelines/` changed (`docs/figma-guidelines/README.md`).

End with one line **Next step: …**.
