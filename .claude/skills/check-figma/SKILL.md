---
name: check-figma
description: Check a designer's changes in the mobile Figma library before they reach code, and list what would break the link to code or has no code equivalent — colours, paddings, gaps or radii not bound to variables, text without a text style, variant values that are not lowercase, deleted or redrawn components, changed properties, new components. Reads Figma only. Use when the designer asks "check my Figma changes", "is Figma ready to sync?", or before sync-from-figma on a larger change.
---

# Check the designer's Figma changes

The designer gets a list of problems with links straight to the layers and fixes them in Figma **before** anything
reaches code. Nothing in Figma or the repository changes, except the baseline when the designer keeps findings on
purpose. Talk in plain words, in the designer's language. They don't need to know the scripts.

The Figma file is the project's library (`figmaFile` in `project.config.json`; the key is the part after `/design/`). Run the commands inside
`packages/mobile-ui`. Keep `use_figma` code and results in the scratchpad, never in the repository.

## 1. Run the check
1. `node scripts/figma-check.mjs script > <scratch>/check.js`
2. Load the `figma-use` skill once per session (`get_figma_skill`, `skillNames: "resource:figma-use"`). Run the file
   with `use_figma` exactly as it is (it reads only). Save the returned JSON to `<scratch>/check-result.json`.
3. `node scripts/figma-check.mjs report <scratch>/check-result.json`

Only **new** problems are reported. `docs/figma-check-baseline.json` keeps what the file already had (about 300
older findings, mostly gaps in the calendar and charts, and 60 helper components such as `Bottom sheet /
BottomSheetHeader`). The icon sets are not scanned (their colours are raw on purpose), nor the pages Icons, Assets
and Native Components. Components whose name starts with `_` or `.` are helpers and never reported as new.

## 2. Explain the report
Group it for the designer, most serious first, each item with its link:

| Report line | What it means | What the designer does |
|---|---|---|
| `DELETED X … the same name now has ID …` | The component was deleted and drawn again. It lost its link to code (Code Connect, descriptions, the snapshot). | Restore the original from the version history and change that one. |
| `DELETED X` | A component with code is gone. | Restore it, unless it should really go. Then the code must drop it too: tell the owner. |
| `PROPERTIES X: was …; now …` | A property or variant value was added, removed or renamed. It changes a prop in code. | Fine if on purpose; sync-from-figma brings it in. Otherwise rename it back. |
| `FIX X – … is not a variable` | A raw colour, padding, gap or radius. Code has no equivalent. | Bind the right variable (`base/*` colour, `spacing/*`, `radius/*`). A colour that doesn't exist yet first becomes a variable. |
| `FIX X – text … has no text style` | Text with its own font settings. | Apply a text style. |
| `FIX X – variant value … is not lowercase` | Breaks the prop value in code and in Code Connect. | Rename (`Large` → `large`, `Yes`/`No` → `true`/`false`, words joined with `-`). |
| `NEW X on page …` | A component with no code yet. | Nothing; sync-from-figma builds it with the add-component skill. |

A long list for one component usually has one cause (a detached instance, a pasted frame). Say so instead of listing
every line. Don't fix anything in Figma yourself unless the owner says yes; then save a version first and log each
change in `docs/figma-changes.md`.

## 3. After the designer fixed things
Run the check again from step 1. When it is clean, or lists only `PROPERTIES` and `NEW`, the file is ready: offer
**sync-from-figma**.

End every report with one line **Next step: …**: the first thing to fix in Figma (then "check my Figma changes"
again), or "sync from Figma" when the file is ready.

## 4. Findings kept on purpose
A raw value the designer keeps on purpose (a decorative colour that will never change with the theme), or a `NEW`
helper that should never become code, is accepted into the baseline so it isn't reported again:
1. `node scripts/figma-check.mjs script snapshot > <scratch>/snap.js`, run it with `use_figma`, save the result.
2. `node scripts/figma-check.mjs accept <scratch>/snap-result.json`

This accepts **every** finding the file has at that moment, so run it only when the report lists nothing but what
should be kept. Commit the baseline locally ("figma-check: accept …"). `PROPERTIES` and `DELETED` are never accepted:
they clear when sync-from-figma refreshes `docs/figma-components.json`, or when the component is restored.
