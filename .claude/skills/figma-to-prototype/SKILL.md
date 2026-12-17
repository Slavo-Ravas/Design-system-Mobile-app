---
name: figma-to-prototype
description: Turn screens a designer drew in Figma (or a written description of screens) into a clickable prototype in the mobile app, built only from @vacuumlabs/mobile-ui components and tokens, with every state (loading, empty, error), the design rules and a check on the iOS and Android simulators in light and dark. Use when the designer shares Figma screen links and asks to "make it clickable", "build a prototype", "code these screens", "code the templates", or describes screens to prototype.
---

# Figma screens → a clickable prototype in the app

The result is real screens in `apps/mobile` that use the library as it is. Talk to the designer in plain words; code,
routes and UI text are in English. Work on a branch named after the task (`git switch -c <name>`).

Read first: `DESIGN_SYSTEM.md` (how to build a prototype, which component, how screens behave), the design rules (`docs/design-rules/default.md`, or `project.md` when `project.config.json` says so)
(the rules print as a list with `node packages/mobile-ui/scripts/design-rules.mjs`), `packages/mobile-ui/docs/components.md`.

## 1. Understand what to build
1. Figma: for each frame `get_screenshot` and `get_design_context`. The context includes the Code Connect snippets
   of library instances: they say which component and props to use. Note anything drawn by hand (not an instance).
2. A written description: list the screens and what each shows; ask about what is missing before you build.
3. For each screen pick the closest recipe (Sign-in, Overview, List, Detail, Form, Settings) and say which.
4. List the states each screen needs: default, loading, empty, error, success, disabled, long texts. Ask when the
   frames don't show them; don't invent business rules.

## 2. Map Figma to code
- Every instance → its library component (the spec `README.md` gives the props). Never restyle one component to look
  like another; a missing component is a proposal for the library (sync-from-figma, new components), not a copy in the app.
- Hand-drawn parts: find the component that does it; if none, say so and propose it.
- Spacing, colour and type come from token classes (`docs/tokens.md`), following the rules (S-01 steps, T-…, C-…).
  A value in Figma that is not a token is a question for the designer, not a hard-coded number.
- Where Figma and the rules disagree, follow the frames and name the rule (`CLAUDE.md`: a request that breaks a rule
  is followed and the rule named).

## 3. Build
1. Routes in `apps/mobile/src/app/`, data and queries in `apps/mobile/src/features/<name>/` (TanStack Query with
   made-up data kept in memory, like `features/expenses/api.ts`). Forms with TanStack Form, settings in Zustand.
2. Every screen except sign-in starts with `Screen` from `lib/screen.tsx`; back buttons call `goBack()`.
3. A form screen opens as a normal screen, not a native modal. A list that adds rows at the top needs
   `maintainVisibleContentPosition={{ disabled: true }}`.
4. States: `Skeleton` on first loading, `Empty` with an action, error `Alert` with "Try again" (the "No connection"
   switch in Settings makes every request fail), `toast()` after success, `loading` on the button while it waits.
5. Imports only from `@vacuumlabs/mobile-ui` (and the icon-set paths). No hard-coded colours, sizes or React Native
   elements the library replaces; lint stops them.

## 4. Check
1. `npm run check` (lint, types, specs, tests). Add a flow test to `apps/mobile/src/app.test.tsx` for the main path,
   and the screen to `apps/mobile/src/a11y.test.tsx`: it checks that every control has a role, a name and its state
   for VoiceOver and TalkBack, fields have labels and images descriptions (design rule A-01).
2. Run the app on the iOS Simulator and an Android emulator (`npm run ios`, `npm run android`; the simulator panel
   with `attach` first). Open each screen and state, in light and dark, and take screenshots. Try large text in
   the system settings once: nothing may be cut off.
3. Compare with the Figma frames side by side: spacing, sizes, type, colour. Fix differences, or list the ones that
   come from the library (`FIGMA-FIXES.md`).
4. Go through the rules that apply and list any exception with its rule ID.

## 5. Hand over
What was built, the screenshots, which states exist and how to reach them, exceptions to the rules, and what the
library is missing. Commit locally; the designer pushes in GitHub Desktop (**Push origin**). Offer **prototype-to-figma**
to draw the screens back into Figma. End with one line **Next step: …**.
