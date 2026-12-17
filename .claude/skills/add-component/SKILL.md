---
name: add-component
description: Build a new component of the mobile library from its Figma design — read the variants, properties and tokens, write the component, stories, tests, spec and Code Connect template, export it, measure it against Figma on iOS and Android in light and dark. Use when the designer adds a component in Figma, asks "add X to the library", or check-figma reports NEW.
---

# Add a component to the library

Follow `CLAUDE.md` → Adding a component, Rules for components and Component specs. This skill is the order of work
and the checks. Work on a branch. Talk to the designer in plain words.

## 1. Is it really new?
1. Get the Figma link (check-figma prints it as `NEW …`). `node-id=26838-2680` is node `26838:2680`.
2. Read it: `get_design_context`, `get_metadata`, `get_screenshot` in light and dark (the variable modes).
3. Look in `packages/mobile-ui/docs/components.md`. If an existing component or a composition of them covers it,
   say so before building. If it is a web pattern (hover, tables, pagination), warn the owner (`CLAUDE.md`).
4. Estimate only after reading it: number of variants and properties, parts, behaviour (keyboard, sheet, gestures).

## 2. Build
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

## 3. Snapshot and docs
Inside `packages/mobile-ui`:
1. `node scripts/figma-components.mjs script <node id>`, run it with `use_figma`, save the result,
   `node scripts/figma-components.mjs save <file>`.
2. `npm run build:docs` (components index, descriptions, guidelines catalogue). A description over the limit means
   the spec is too long: shorten the spec, not the output.
3. `npm run check` until it passes. `check:specs` prints what differs between spec, code and Figma.

## 4. Measure against Figma
1. Add specimens to `apps/mobile/src/app/compare/measure.tsx`, one `['<variant node id>', <width in Figma or 0>,
   <element>]` per variant, as the others.
2. Read them from Figma: inside `apps/mobile/scripts/figma-compare`, `node figma-read.mjs script <variant ids>`, run
   with `use_figma`, save, `node figma-read.mjs save <file>`.
3. Add the component to the closest compare screen (`apps/mobile/src/app/compare/`) the way its Figma page shows it.
4. Start `node apps/mobile/scripts/figma-compare/recv.mjs` in the background, open the app on the iOS Simulator and an
   Android emulator, run `bash apps/mobile/scripts/figma-compare/run.sh ios light <ids>` and also `dark`, `android`.
   Fix the differences, or write the ones on purpose into `FIGMA-FIXES.md`.

## 5. Hand over
Commit locally. Tell the designer what was built, the props, screenshots in light and dark from both platforms, and
what is in `FIGMA-FIXES.md`. If one platform could not be checked, say so; never claim it was.

Only with the owner's yes: write the description into Figma (`node scripts/figma-docs.mjs script`, save a version
first, log it in `docs/figma-changes.md`). Only a person pushes and publishes the library. Code Connect is published by the owner with
`packages/mobile-ui/scripts/figma-publish.sh` (see `CLAUDE.md` → Writing to Figma).

End with one line **Next step: …**.
