---
name: prototype-to-figma
description: Redraw screens of a prototype in the mobile app into the project's Figma file from library instances only — 375 × 812 frames, auto layout, spacing and colour variables, each state as its own frame, laid out as flows that read left to right with step labels and arrows — so the designer can continue in Figma. Writes to Figma only after the owner's yes. Use when the designer says "redraw the prototype in Figma", "put this screen into Figma", "I want to continue in Figma".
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
- Before drawing, ask whether to draw **light only** (Recommended), dark only or both (`AskUserQuestion`). One mode is
  usually enough: any frame's mode can be switched in Figma.
- **Flows:** a flow is one path of the user through the prototype ("Report a trip"): its steps in order, and the
  states and branches that come off each step (empty, loading, error, worst case). Take them from
  `docs/research/<name>/03-user-flow.md`; without it, derive them from the screens and `states.ts`. Show the designer
  the list (flow → numbered steps → branches) and let them correct it before you draw. Every frame belongs to exactly
  one flow; a state that fits none goes under its screen's step, or into a last flow `Other states`.
- **Flow annotations** (flow header, step labels, arrows, sections) stay outside the screen frames, so a frame can be
  copied without them. Their texts are Typography instances; the arrows are the only vectors allowed.
- A text that no Typography component fits gets a text style and a colour variable (`rawText()`), and every one is
  listed in the hand-over. A component without a Figma node: stop and say so, don't draw it.
- If the page exists already (a second run), update it in place. Never make a duplicate.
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

- Sample content left in library instances (default titles, sample photos, extra rows) is replaced or hidden; none of
  it may stay visible.
- Before writing, read the property names of every component you'll use in one read-only call
  (`componentPropertyDefinitions`). Never guess one.

## 3. Build
Start every script with the helpers in `figma-helpers.js` next to this file. Paste the whole file: calls don't share
code, and it is about 18 KB of the 50 KB a call may have. `phone()`, `comp()`, `set()`, `nested()`, `frame()`,
`add()`, `paint()`, `rawText()`, `darkCopy()` and `audit()` build and check a screen; `flowSection()`,
`flowHeader()`, `layoutFlow()` and `checkFlow()` lay out the page. Sizes are in px, as the inventory prints them.
Return `WARN` from every call: it lists what had no variable. Switch to the page first (`setCurrentPageAsync`).
1. **Screens:** `phone("<Screen> / <State>")` for each screen and state. Build `<Screen> / Default` first, make the
   other states from clones of it and change only what differs. A screen that scrolls gets a taller frame. Texts as in
   the app (realistic data, not lorem ipsum).
2. **Dark**, only when asked for: `darkCopy(screen)` names the copy `<Screen> / <State> / Dark`; then set the dark
   variant of its `iOS Status-bar`. For dark only, delete the light frame afterwards. When the light frame changes,
   make the copy again.
3. **Layout**, one call per flow once its screens exist:
   - `flowSection(page, "<Flow>")`: one section per flow, all on the assignment's page, one below the other.
   - `flowHeader(section, …)`: the flow's name, one sentence on what the user achieves, and the ticket with its link.
   - `layoutFlow(section, steps, { ids, dark })`: the **main path is one row**, left to right, tops aligned; each
     step's **states and branches go below it** in the same column. It adds the labels (`1 · Trips`,
     `2 · New trip`, `2a · New trip – error`) and the arrows, named after the user's action ("Tap New trip") or the
     branch's condition ("No trips yet"). With both modes, `dark: "below"` (Recommended) repeats the grid under the
     light one and `"beside"` puts each dark copy next to its light frame.
   - Coordinates on the page are layout, not design values: they need no variables.

Figma's plugin API, what to watch for:
- `resize()` resets hugging: set the sizing modes after it (`frame()` does). Fill with `layoutSizingHorizontal` /
  `layoutSizingVertical = "FILL"` (`add()` does), after the child is in its parent.
- Hidden layers inside an instance can't be reached afterwards: set every nested property first, hide last.
- If a swap property doesn't change the icon you see, use `swapComponent` on the nested icon instance.
- Text that is no property can be overridden on its nested text layer, after loading its font.
- A script can't remove a page: to redo a flow, clear its section.

## 4. Check
1. `audit(screen)` for every frame, in one read-only call: `raw` may hold only the `rawText()` exceptions, `unbound` must
   be empty. Report the counts.
2. `checkFlow(section)` for every flow must return no problems: it checks the header, a label above every frame, the
   order from left to right, states below their step and that nothing overlaps. Then `get_screenshot` of the section.
3. `get_screenshot` of each frame and compare with the simulator screenshot. Fix differences.
4. Save a second version ("<task>: screens in Figma") and log in `docs/figma-changes.md`: page, sections, frames,
   compositions, both version numbers.

## 5. Hand over
Links to the page and each flow's section (also into `docs/research/<name>/README.md`), the flows with their steps, what is a composition rather than a library component, what differs from the
app and why, every `rawText()` exception and every `WARN`. End with one line **Next step: …**.
