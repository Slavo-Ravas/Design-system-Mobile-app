---
name: design-rules
description: Use and maintain the mobile design rules (docs/design-rules/default.md, or a project's own project.md) — check a screen or a Figma frame against them, add or change a rule with its ID, source and code example, derive a project's own rules from its templates, and keep the screen recipes, Figma guidelines and Templates page in step. Use when the designer says "define the design rules", "update the design rules", "check this design against our rules", "does this screen follow our rules?", "add a rule", "change the spacing rule", or when the Templates page changed.
---

# Design rules

New screens stay consistent because they follow rules, not the nearest screen. The rules that apply are in
`docs/design-rules/default.md` (the base template's), or in `docs/design-rules/project.md` when
`designRules.source` in `project.config.json` is `project`. Work in the file that applies. In the rules: each has an ID (`L-05`), the rule, who sets it (`template` = seen in a screen of the
sample app, drawn the same on the Figma page `Templates`; `designer` = a decision of the owner), its source and, when
there is one, the code that shows it. Talk to the designer in plain words.

`node packages/mobile-ui/scripts/design-rules.mjs` prints every rule that applies (ID, set by, title); `--missing`
prints the default rules `project.md` hasn't decided yet. `npm run check` fails when a
rule is malformed, or when `DESIGN_SYSTEM.md` or `docs/figma-guidelines/layout.md` names an ID that doesn't
exist.

## Checking a screen against the rules
Used by figma-to-prototype, ui-design-flow and on request.
1. Pick the recipe (R-01…R-06, group R of the rules) closest to the screen.
2. A screen in the app: open it on the simulator, screenshot it, read its code. A Figma frame: `get_screenshot`,
   `get_design_context`, `get_metadata`.
3. Go group by group: Principles (P), Layout (L), Spacing (S), Typography (T), Colour and shape (C), Touch and sizes
   (D), Choosing components (K), Behaviour (B), Formatting (F), Copy (W), Accessibility (A), Charts (G). For each rule that applies say: followed, broken (what and where), or not visible (states that
   are not drawn, behaviour). Measure, don't guess from one screenshot.
4. Report breaks first, each with its rule ID and how to fix it. A break the designer wants to keep is listed as an
   exception with the ID and reason (in the task's notes or the PR).
5. A decision no rule covers: ask, and offer to add it as a new rule.

## Adding or changing a rule
1. Agree the wording with the designer. A new rule takes the next free ID in its group; IDs never change meaning,
   a removed rule keeps its ID retired (screens and documents refer to them).
2. Write it in the file that applies, in the format at the top of `default.md`: `### X-NN Title`, then `- **Rule:**`, `- **Set by:**`,
   `- **Source:**` (the screen file, or the decision and where it is written), `- **Code:**` (optional, a path in
   `apps/mobile`).
3. If it changes how a recipe looks, update its R rule and the template screen in the app.
4. Update `docs/figma-guidelines/layout.md` (or the file it belongs to) so the Figma agent knows it, then
   `npm run check` (size limit and IDs). A person uploads the changed guideline files in Figma
   (`docs/figma-guidelines/README.md`).
5. If the Templates page no longer matches, offer **prototype-to-figma** to redraw the affected frames (with a yes).
6. Commit locally: "Design rules: …".

## A project's own rules
When a project has redesigned its templates (the Figma page `Templates` and the screens in the app), its rules come
from them instead of the base's defaults.
1. Copy `docs/design-rules/default.md` to `project.md`, title "Design rules: <project name>", and set
   `designRules.source` to `project` in `project.config.json`.
2. Read the project's Templates frames and screens. Go through every rule: keep it, change its values to what the
   project draws (the source is then that frame or screen), or, when the project decides otherwise, rewrite it with the
   designer's decision as the source. Keep every ID, even for a rule the project does not use: then its rule says
   "Not used in this project" and why.
3. Ask the designer what the templates don't show (`AskUserQuestion`, at most 4 at once).
4. Update the recipes (group R), `docs/templates.md` and `docs/figma-guidelines/layout.md` and `behavior.md` to the project's values,
   then `npm run check`.
5. After an update from the base: `node packages/mobile-ui/scripts/design-rules.mjs --missing` lists the new
   default rules, and `git diff ORIG_HEAD -- docs/design-rules/default.md` the changed ones. Decide each with the
   designer the same way.

## When the Templates page or the sample screens changed
Read the changed frames (`get_metadata`, `get_design_context`) or screens, compare with the rules marked `template`, and list
what differs: a new value used in two or more frames becomes the rule, a value used once is a question. Ask the
designer (`AskUserQuestion`, at most 4 questions at once), then change the rules as above.

End with one line **Next step: …**.
