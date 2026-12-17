---
name: review-sync
description: Let the designer approve a sync from Figma on one page — the theme changes as colour swatches before and after (light and dark), and for each changed component what changed, pictures from the simulator and Figma, the measured values against Figma and an Approved / Needs changes form — then act on the feedback they paste back. Use at the end of sync-from-figma, or when the designer says "review the sync", "show me what changed".
---

# Review a sync with the designer

After **sync-from-figma** the designer sees what changed and approves it on one page, without opening the app
component by component. `packages/mobile-ui/scripts/sync-review.mjs` builds a self-contained HTML page. Talk in plain
words. The page goes to `.sync-review/` (ignored by git); never commit it.

## 1. What changed
`<ref>` is the commit before the sync (`git log --oneline`; if the sync isn't committed yet, `HEAD`). Inside
`packages/mobile-ui`, save the output in the scratchpad:
```bash
node scripts/sync-review.mjs changed <ref> > <scratchpad>/review.json
```
It lists the changed theme values (colours per mode, radius, type, shadows) and the changed component folders.

## 2. Fill in review.json
For each component, from what the sync did:
- `changes`: one or two plain sentences (what the designer changed, what the app does now);
- `status`: `match` or `differs` (say why in `notes`); leave it out when there is nothing to look at (a renamed
  property, a spec text);
- `measurements`: `[what, Figma, app]` rows from the measuring (`figma-compare`, `cmp.py` output): heights,
  paddings, gaps, colours, radius, font. A row whose values differ is red;
- `images`: `{ label, path }`. Take the app from its compare screen on the simulator, light and dark
  (`xcrun simctl io booted screenshot <scratchpad>/<name>-ios-light.png` after opening
  `<scheme>://compare/<screen>?theme=light`); Android the same way with `adb exec-out screencap -p`. A Figma picture
  only if you saved one as a file;
- `notes`: what the designer must decide (a value with no token, a difference you could not remove).
Drop folders that changed only for tooling (a test, a story) and mean nothing to the designer.

## 3. Build and send
```bash
node scripts/sync-review.mjs build <scratchpad>/review.json
```
Open the written file and check that every picture is there and the theme table is complete. Send it with
`SendUserFile` (`display: "render"`). If they want to share it, offer to publish it as a private artifact.

## 4. Read the feedback
The designer marks each component and clicks **Copy feedback**, then pastes the text ("Sync review feedback: …").
For each "Needs changes":
- the app does not match Figma: fix it as in sync-from-figma, measure again, commit;
- Figma itself is wrong, or the designer changed their mind: they fix it in Figma, then **check-figma** and
  **sync-from-figma** again;
- a decision from `notes`: do what they chose and record it (spec, `FIGMA-FIXES.md`, design rules).
Rebuild the page for what changed and send it again. When everything is approved, continue with sync-from-figma
step 7 (Hand over).

End with one line **Next step: …**.
