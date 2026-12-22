---
name: figma-to-prototype
description: Turn screens a designer drew in Figma (or a written description of screens) into a clickable prototype in the mobile app, built only from @vacuumlabs/mobile-ui components and tokens, with every state (loading, empty, error), the design rules and a check on the iOS and Android simulators in light and dark. Use when the designer shares Figma screen links and asks to "make it clickable", "build a prototype", "code these screens", "code the templates", or describes screens to prototype.
---

# Figma screens → a clickable prototype in the app

The result is real screens in `apps/mobile` that use the library as it is. Talk to the designer in plain words; code,
routes and UI text are in English. Work on a branch named after the task (`git switch -c <name>`, from `main`).

## 0. Before you start
- **Where it goes:** a prototype (the usual case) is a folder of screens, `node scripts/new-prototype.mjs <name>`
  (`DESIGN_SYSTEM.md` 1.2): `apps/mobile/src/app/<name>/` with its All states screen, data in
  `apps/mobile/src/features/<name>/`. **Coding the templates** (*"Code the templates"*) is the exception: then you
  change the template screens of the app themselves (below).
- **Which Figma file:** the links must be from the project's file (`figmaFile` in `project.config.json`). A link from
  another file: say so; its components are not the ones mapped to this code.
- **Is the code in step with Figma?** The prototype uses the library as it is in code. If the designer changed the
  theme or components since the last sync, the prototype won't match. Quick check: the designer's answer, or
  `node packages/mobile-ui/scripts/figma-fingerprints.mjs --script` run with `use_figma` and `--compare`. If they
  differ, offer **sync-from-figma** first (or go on and say the colours and sizes follow the last synced state).
- **Look and templates:** `theme.restyle` and `designRules.ownTemplates` in `project.config.json`. In a project (not
  the base) where either is missing, ask the two questions of the **new-project** skill (step 5) once and write the
  answers down. With `restyle: false` the project keeps the base look: skip the check above unless the frames visibly
  use other colours or fonts.
- **Which design rules:** `designRules.source` in `project.config.json`. With `default`, tell the designer the screens
  follow the base template's default rules. That is a complete setup for a project that keeps the default templates.
- **Figma tools:** use the Figma tools that take a `fileKey`. If `get_design_context` asks for its design-to-code
  guidance, load it with `get_figma_skill` first.

## Coding the templates
When the designer says *"Code the templates"* with the link to the page `Templates` (`NEW_PROJECT_GUIDE.md` step 4):
1. Read the page: sections `<N>. <Name>`, frames `<Name> / <State>` (`docs/templates.md`). Each template has its
   screen in the app (`docs/templates.md` → Code); a new template gets a new screen next to them and a row in that
   table.
2. Change each template screen to match its frames, with every state the frames show (`?state=` for loading, empty
   and error, as in the prototypes), by steps 2–4 below. Keep the sample app working: sign-in, the tabs and the flow
   tests in `app.test.tsx` (change the tests where the screens changed on purpose).
3. Don't follow the old rules where the frames differ: the frames are the new source. Write down every decision the
   frames don't make (states not drawn, keyboard, what a gesture does, large text): the **design-rules** skill asks
   the designer about them next.
4. Update the status in `docs/templates.md` (☑ coded) and end with **Next step: say "Define the design rules"**.

Read first: `DESIGN_SYSTEM.md` (how to build a prototype, which component, how screens behave), the design rules (`docs/design-rules/default.md`, or `project.md` when `project.config.json` says so)
(the rules print as a list with `node packages/mobile-ui/scripts/design-rules.mjs`), `packages/mobile-ui/docs/components.md`.

## 1. Understand what to build
1. Figma: for each frame `get_screenshot` and `get_design_context`. The context includes the Code Connect snippets
   of library instances: they say which component and props to use. Note anything drawn by hand (not an instance).
   **No snippets** (the project's Code Connect isn't published yet): take the component's name and variant values from
   `get_metadata`, find its node in `packages/mobile-ui/docs/figma-nodes.json` (a project's copy: `nodeOverrides` in
   `project.config.json`) and read its `*.figma.ts` template. Never guess props from pixels.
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
- **Sample content** left in library instances (default titles, sample photos, placeholder icons) is not the design:
  replace it with realistic content for the screen (`DESIGN_SYSTEM.md` 1.4) and list what you chose.
- **Check the design against the design rules before writing code** (the procedure "Checking a design against the
  rules" in the **design-rules** skill). List each difference with its rule ID and let the designer decide for each:
  an exception for this screen, a change to the rule, or building it by the rule. Don't pick silently. What the frames
  don't show (states, keyboard, behaviour) follows the rules without asking. This doesn't apply to coding the
  templates: there the frames are the new source of the rules.
- A **written request** that breaks a rule is followed and the rule named (`CLAUDE.md`).
- Where Figma and the guide disagree and no rule decides: Figma wins for layout and look, `DESIGN_SYSTEM.md` §4 and the
  component specs win for behaviour. Name each such choice in the hand-over.

## 3. Build
1. Routes in `apps/mobile/src/app/`, data and queries in `apps/mobile/src/features/<name>/` (TanStack Query with
   made-up data kept in memory, like `features/expenses/api.ts`). Forms with TanStack Form, settings in Zustand.
2. Every screen except sign-in starts with `Screen` from `lib/screen.tsx`; back buttons call `goBack()`.
3. A form screen opens as a normal screen, not a native modal. A list that adds rows at the top needs
   `maintainVisibleContentPosition={{ disabled: true }}`.
4. States: `Skeleton` on first loading, `Empty` with an action, error `Alert` with "Try again" (the "No connection"
   switch in Settings makes every request fail), `toast()` after success, `loading` on the button while it waits.
5. Every state opens from a link and is listed in `features/<name>/states.ts` (the All states screen): `?state=` for
   data (`loading`, `empty`, `error`, `worst`), `?demo=` for states that need a tap (an open sheet, a validation error).
6. `?state=worst` returns **realistic worst-case data**: the longest plausible names (a company's full legal name, a
   double-barrelled surname), a two-letter name, an empty optional value, very large and very small amounts, a negative
   one where it can happen, a long note, diacritics and an emoji. Plausible values, never "aaaa…". It comes through the
   made-up data (`features/<name>/api.ts`), never by editing the screen.
7. Imports only from `@vacuumlabs/mobile-ui` (and the icon-set paths). No hard-coded colours, sizes or React Native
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

Then the quality checks. They find what comparing screenshots misses; run all four on every screen:
1. **Screen readers:** `node scripts/a11y-check.mjs` passes for every new screen. The script can't hear the order or
   see touch sizes: read the screen's tree on the simulator (`inspect`) and check that the order makes sense, that
   icon-only buttons say what they do and that errors are read out.
2. **Worst case:** open every `?state=worst` in the default and in large text, on iOS and Android. Look for text cut
   off or running out of its box, badges and amounts pushed out, squashed avatars, a separator with nothing after it,
   a bottom button that covers content. Typical fixes: `flex-1` (and `min-w-0`) on the text column, `shrink-0` on what must keep its size,
   minimum instead of fixed heights. If the **`break-ui`** skill is installed, use it for ideas of what to try.
3. **Code against the specs:** for every library component used, compare the code with its spec's MUST rules and
   invalid combinations, above all those checked by `manual (review by hand)`, which lint doesn't catch. Then by hand: each field has the
   right keyboard and Next / Done, buttons are `loading` while a request runs, pressing twice doesn't send twice,
   leaving a screen and coming back works, long lists use a virtualised list, dates and amounts follow the F rules.
4. **Copy:** read every label, button, error, empty state and toast against the W rules (if the **`clarify`** skill is
   installed, use it). Buttons say what happens, errors say what happened and what to do next, and one thing has one
   name on every screen.

Fix what is in the prototype and run the checks again on what you changed. A problem inside a library component or a
token is not fixed in the prototype: list it for the designer (in an assignment, in its `README.md` under "For the
library"). Don't use "make it look better" skills here (`CLAUDE.md` → Building prototypes).

## 5. Hand over
Briefly:
- what was built, the screenshots, which states exist and how to reach them (`<scheme>://<name>/states`);
- which design rules applied (default or project), the differences and what the designer decided for each, and
  decisions no rule covered (candidates for **design-rules**);
- what in Figma had no equivalent in code and what you used instead;
- what the quality checks found that the prototype can't fix, and compositions that could become library components;
- what could not be checked (for example no Android emulator). Never claim it was.

Commit locally; the designer pushes in GitHub Desktop (**Push origin**). Offer **prototype-to-figma**
to draw the screens back into Figma. End with one line **Next step: …**.
