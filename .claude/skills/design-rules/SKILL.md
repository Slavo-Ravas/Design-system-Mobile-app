---
name: design-rules
description: Derive a project's mobile design rules (principles, layout, spacing, typography, colour, touch, component choice, behaviour, formatting, copy, accessibility, charts, screen recipes) from its screen templates in Figma and the template screens of the app, ask the designer about everything the templates can't show or contradict, and write them to docs/design-rules/project.md so new screens are built consistently without guessing. Also holds the procedure other skills use to check a screen or a Figma frame against the rules, and how to add or change one rule. Use when the designer says "define the design rules", "update the design rules", "check this design against our rules", "does this screen follow our rules?", "add a rule", "change the spacing rule", or when the Templates page changed.
---

# Design rules from the screen templates

New screens stay consistent because they are built from rules, not by copying the nearest screen and guessing. The
rules come from the project's **screen templates** (Figma page `Templates`, coded as the template screens of the
app); what the templates can't show, the designer decides. Every rule has an ID, a source and, where there is one, an
example in code.

Talk to the designer in plain words, in their language; files are in English. Run commands from the repo root.

## Two sets, one switch
- `docs/design-rules/default.md`: the base template's rules (from its templates and decisions). The full list of
  rule IDs every set must decide: `node packages/mobile-ui/scripts/design-rules.mjs --checklist` (ID, `template` or
  `designer`, title).
- `docs/design-rules/project.md`: the project's rules, written by this skill. Same format and the same IDs.
- `project.config.json` → `designRules.source`: `default` or `project`
  (`node packages/mobile-ui/scripts/design-rules.mjs --active` prints the file). With `project`, only `project.md`
  applies; nothing is taken from `default.md` without the designer deciding it.

The format of a rule: `### X-NN Title`, then `- **Rule:**`, `- **Set by:**` (`template` = seen in the templates,
`designer` = a decision), `- **Source:**` (a frame node ID, a screen file, or "decision <date>") and optionally
`- **Code:**` (a path in `apps/mobile`). Groups: Principles (P), Layout (L), Spacing (S), Typography (T), Colour and
shape (C), Touch and sizes (D), Choosing components (K), Behaviour (B), Formatting (F), Copy (W), Accessibility (A),
Charts (G), Screen recipes (R).

**In the base repo** (`project.config.json` points at the base Figma file), this skill edits `default.md` instead
of writing `project.md`, and `source` stays `default`.

## When to run
In the project flow (`NEW_PROJECT_GUIDE.md` step 4): restyle → **design templates** → **code templates**
(*"Code the templates"*, `figma-to-prototype`) → **this skill** (*"Define the design rules"*) → prototypes. Run it
again when the templates change or a new template is added (*"Update the design rules"*). Other skills send the
designer here when a check finds a rule that should change.

If the template screens of the app don't match the Figma templates yet, offer to code them first: coding reveals
what the frames don't say (states, keyboard, large text) and gives every rule an example. Without code, derive from
Figma alone and say so.

## 1. Can the templates be read?
Rules read from a hand-drawn template are wrong. Load the `figma-use` skill (`get_figma_skill`,
`skillNames: "resource:figma-use"`), then run `.claude/skills/design-rules/templates-audit.template.js` as it is with
`use_figma` on the project's file (it only reads). It lists per template (sections `<N>. <Name>`, frames
`<Name> / <State>`, see `docs/templates.md`):
- `handDrawn`: shapes outside library instances (hand-drawn controls, detached instances);
- `noAutoLayout`, `looseSpacing` (paddings and gaps not bound to `spacing/*`), `rawColour`, `rawText` (no text style);
- `missingTemplates` and `missingStates`: the 6 templates and the states the checklist asks for.

Report it to the designer with links (`<figmaFile>?node-id=<id with - instead of :>`). Missing states are not a
blocker: those rules are asked in step 4. Stop until the designer fixes the other problems or says to go on with them
listed as known gaps.

## 2. Collect the evidence
For each template frame: `get_design_context` (or per section) and `get_metadata`. For each template screen in the
app (`docs/templates.md` → Code): `node scripts/screen-inventory.mjs <file>` lists what it is built from, with gaps
and paddings; open it on the iOS Simulator to see it. Note per rule ID what each template shows, with the node ID.
Keep notes in the scratchpad.

## 3. Derive the rules
Go through the checklist rule by rule:
- **`template` rules:** the value the templates use. The same value in 2+ templates → the rule. A value that differs
  between templates, or appears once, is a question for step 4 (rule, exception or mistake in the template). Prefer
  what the frames show over the code when they disagree, and ask.
- **`designer` rules:** a question for step 4, unless the templates now show it (a drawn Empty frame answers B-02).
- **New patterns** the templates show and the checklist doesn't (a new card type, a step-by-step form): propose a new
  rule with the next free ID in its group (`K-04`). Ask before adding it.
- A rule the project does not use keeps its ID; its rule then says "Not used in this project" and why.
- Generalise only what the evidence supports. Principles (`P-…`) state what the templates do consistently.

## 4. Ask the designer
Use `AskUserQuestion`, at most 4 questions per call, contradictions first, then the `designer` rules by group
(principles and layout → colour and components → behaviour → formatting, copy, charts). Each question stands on its
own: what the templates show, the options, and the current value as "(Recommended)" when it still fits. Never take
the default value without asking. Write the answers down as you go.

## 5. Write and approve
1. Write `docs/design-rules/project.md` (in the base repo: `default.md`), copying the structure of `default.md`: the
   intro (which templates, which date), then every rule with **Rule**, **Set by**, **Source** and **Code**. The
   recipes (group R) point at the template screens of the app.
2. Show the designer a short summary: counts per group, what changed against the previous set (or the default), the
   open gaps (states not drawn). On their approval set in `project.config.json`:
   `"designRules": { "source": "project", "ownTemplates": true, "templates": "<Templates page node ID>", "approved": "<YYYY-MM-DD>" }`.
3. `node packages/mobile-ui/scripts/design-rules.mjs --check` must pass (every ID decided, every rule well formed).
4. Update `docs/templates.md` (status table) and rewrite `docs/figma-guidelines/layout.md` and `behavior.md` from the
   new rules (same structure, rule IDs in brackets), then `npm run check` (size limit, rule IDs). Tell the designer
   to upload all six files of `docs/figma-guidelines/` (Replace; `NEW_PROJECT_GUIDE.md`, "Guidelines"); a person does
   that.
5. If a rule now differs from the template screens of the app, list the differences and offer to update the code.
6. Commit locally: `Design rules: …`. Don't push.
7. End with one line **Next step: …** naming the single next action (e.g. "GitHub Desktop → Push origin", or
   uploading the guidelines when `layout.md` changed).

**Updating:** when `project.md` exists, compare the templates with it and ask only about what changed; keep every
other rule and its source. Update `approved`. After an update from the base,
`node packages/mobile-ui/scripts/design-rules.mjs --missing` lists the new default rules and
`git diff ORIG_HEAD -- docs/design-rules/default.md` the changed ones: decide each with the designer the same way.

## Adding or changing one rule
1. Agree the wording with the designer. A new rule takes the next free ID in its group; IDs never change meaning,
   a removed rule keeps its ID retired (screens and documents refer to them).
2. Write it in the file that applies, in the format above.
3. If it changes how a recipe looks, update its R rule and the template screen in the app.
4. Update `docs/figma-guidelines/layout.md` (or the file it belongs to), then `npm run check`. A person uploads the
   changed guideline files in Figma.
5. If the Templates page no longer matches, offer **prototype-to-figma** to redraw the affected frames (with a yes).
6. Commit locally: "Design rules: …".

## Checking a design against the rules
Used by `figma-to-prototype`, `ui-design-flow` and `prototype-to-figma` before building, and on request
(*"Check this design against our rules"*).
1. The rules that apply: `node packages/mobile-ui/scripts/design-rules.mjs` (`--active` names the file). With
   `default`, tell the designer the screens follow the default rules.
2. Pick the recipe (`R-01`…`R-06`) closest to the screen. A screen in the app: open it on the simulator, screenshot
   it, read its code and its inventory. A Figma frame: `get_screenshot`, `get_design_context`, `get_metadata`.
3. Compare group by group with the rules a screenshot and the code can show: top bar and fixed button (L-…), spacing
   (S-…), type (T-…), colour use (C-…), touch sizes (D-…), component choice (K-…), copy (W-…), formats (F-…). Measure,
   don't guess from one screenshot.
4. List each difference: rule ID, what the rule says, what the design does, link to the layer or file. Ask the
   designer per difference (`AskUserQuestion`, grouped): **exception** for this screen (noted in the hand-over),
   **change the rule** (run this skill), or **fix the design** (build it by the rule and say so).
5. What the design doesn't show (states, behaviour, keyboard) is built by the rules without asking.
6. A decision no rule covers: ask, and suggest adding the answer as a rule.

## Rules
- Don't change library components, specs or tokens here; a rule that needs one is a task for the library.
- Don't mark a set approved without the designer's word in chat.
- Don't edit `default.md` in a project; it comes from the base and `pull-base-updates` replaces it.
