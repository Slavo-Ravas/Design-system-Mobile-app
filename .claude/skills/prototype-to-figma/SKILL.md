---
name: prototype-to-figma
description: Redraw screens of a prototype in the mobile app into the project's Figma file from library instances only — 375 × 812 frames, auto layout, spacing and colour variables, each state as its own frame and a dark copy — so the designer can continue in Figma. Writes to Figma only after the owner's yes. Use when the designer says "redraw the prototype in Figma", "put this screen into Figma", "I want to continue in Figma".
---

# Prototype in the app → Figma, linked to the library

Every element in the frame is an instance of a library component or an auto layout frame bound to variables, never a
drawn copy. The Figma page `Templates` (`22883:2`) is the example to follow: open it before you start.

## Rules
- Writing to Figma needs an explicit yes from the owner (`CLAUDE.md`). Ask once for the whole job, naming the page.
- First `save_file_version` with a name that says what is coming ("Before <task>").
- Load the `figma-use` skill (`get_figma_skill`, `skillNames: "resource:figma-use"`). Each `use_figma` call stays
  under 50 KB; one call per screen or per state is a good size. A failed call changes nothing (it is rolled back),
  so fix it and run it again.
- Draw on a new page named after the assignment, `🧪 <name>` (`orb-142-trip-report`), in the project's Figma file
  (`figmaFile` in `project.config.json`), or on the page the designer names. Nothing else in the file changes. Never
  change library components.
- Ask whether to draw light, dark or both. One mode is usually enough: any frame's mode can be switched in Figma.
- **Which states:** every row of the prototype's All states screen (`states` in `apps/mobile/src/features/<name>/states.ts`), not only
  the default. Open each link on the simulator (`<scheme>://<name>/…?state=…`) for what is on screen.

## 1. Read each screen
For every screen run `node scripts/screen-inventory.mjs <screen.tsx>`. It prints the tree from the code:
each library component with its props, its Figma node and the Code Connect template that maps the props to Figma
properties, the layout views (row or column, gaps and padding in px) and the app's own parts (`ExpenseRow`), each once.
The `Screen` wrapper is a top bar, content with `gap-6 px-4 pt-4 pb-8` and the footer. The inventory shows every
branch of a condition and a list's row once: take a screenshot of each state on the simulator for what is on screen.

## 2. Map to Figma
- Each component's Figma node and template are in the inventory. Props map to Figma properties as the template shows
  (it is the same mapping in reverse). A node in `nodeOverrides` of `project.config.json` is the project's copy: use that ID.
- Text properties are set with `setProperties` on the instance (`Card Title`, `Title Text` and others are TEXT
  properties, not switches). Instance swaps (icons) take a component key; when that is not possible, hide the layer.
- The phone frame: 375 × 812 (L-01), the `iOS Status-bar` instance at the top, `Nav Bar` (TopBar) and, on tab
  screens, `Bottom Navigation`. Content is a vertical auto layout frame with padding and gaps bound to `spacing/*`,
  fills bound to `3. Mode` variables.
- Known limits: hiding rows inside an `ItemGroup` or `Switch Group` instance fails. Use a column of `Item` and
  `Divider` (or of `Switch`) instead and name the frame after the composition (`ExpenseRow`, `Facts`).

## 3. Build
1. A section per screen (`<N>. <Screen>`) with the frames `<Screen> / Default`, then each state
   (`<Screen> / Loading`, `<Screen> / Empty`, …) side by side, and, when asked for, `<Screen> / Default / Dark`: a copy whose only change is the `3. Mode` collection set to Dark on the frame
   (`setExplicitVariableModeForCollection`) and the dark status bar variant.
2. Texts as in the app (realistic data, not lorem ipsum).

## 4. Check
1. Read back in one read-only call: no drawn shapes or text outside instances, every frame fill and every gap and
   padding bound to a variable. Report the counts.
2. `get_screenshot` of each frame and compare with the simulator screenshot. Fix differences.
3. Save a second version ("<task>: screens in Figma") and log in `docs/figma-changes.md`: page, sections, frames,
   compositions, both version numbers.

## 5. Hand over
Links to the page and each section, what is a composition rather than a library component, what differs from the
app and why. End with one line **Next step: …**.
