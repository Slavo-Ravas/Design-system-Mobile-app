# Figma library guidelines

Guideline files for the Figma agent. Figma gives them to its AI automatically when it designs with the
**Mobile App Library**. This README is not uploaded.

| File | Source |
| --- | --- |
| `overview.md`, `behavior.md`, `tokens.md`, `anti-patterns.md` | written by hand, from `CLAUDE.md`, the specs and `packages/mobile-ui/docs/tokens.md` |
| `layout.md` | written by hand, condensed from `docs/design-rules/default.md` and `docs/screen-recipes.md` (rule IDs in brackets) |
| `components.md` | **generated** from the specs and `packages/mobile-ui/docs/figma-components.json` by `npm run build:docs`. Do not edit it |

## Updating
- After changing a spec: `npm run build:docs`. `npm run check` fails when `components.md` is out of date or the
  folder grows past 100 KB, the size Figma recommends.
- After renaming Figma components or properties, refresh `figma-components.json` first (see `CLAUDE.md` → Writing to Figma).
- When the design rules, tokens or behaviour rules change, update the hand-written file that covers the topic.

## Uploading (a person does it, there is no API)
Always upload all six `.md` files (everything here except this README), never only the changed ones.
1. Open the library file in Figma, press ⌘K and run **Manage guidelines…** (main menu → Library → Manage guidelines).
   If it is missing, the organisation does not have the beta yet.
2. **Upload** the six files. Where a file is already there, choose **Replace**. Click **Apply changes**.
3. Publish the library.

Guidelines are not saved in the `.fig` file and are not copied with it, so this folder is their only copy.
The Figma agent uses more AI credits when guidelines are attached.
