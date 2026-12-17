---
name: pull-base-updates
description: Bring updates from the base mobile template (new components, fixes, docs, rules, skills) into a client project's copy — preview what the base changed, merge it with git keeping the project's theme and settings, regenerate, check, commit locally, and give the designer the Figma to-do (Figma files cannot be merged). Use when the designer says "pull base updates", "update from the template", "get the new components from the base".
---

# Pull updates from the base template into a project

The project's repository is a copy of the base one; the git remote `upstream` is the base. Code merges through git.
**Figma does not merge**: what the base changed in its library, the project's designer repeats in the project's
file, and new base components are copied in, which gives them new node IDs (recorded in `project.config.json` →
`nodeOverrides`). Commit locally only; a person pushes. Talk in plain words.

## 0. Before you start
- In the base repository itself (`figmaFile` in `project.config.json` is the base file `9mpQpAPVTVY6FsxGdLL8Yu`)
  there is nothing to pull: say so and stop.
- The working tree must be clean (`git status`). If not, ask to commit first.
- `git remote -v` must list `upstream`. If not, ask for the base repository's URL and add it; never guess it.
- Work on a branch: `git switch -c base-update-<YYYY-MM-DD>`.

## 1. Preview
```bash
git fetch upstream
node packages/mobile-ui/scripts/base-updates.mjs preview
```
It lists the base commits since the last merge, new and redrawn base components, changed specs, changed design
rules, files both sides changed (with the rule that settles each) and the **Figma to-do**. Tell the designer in plain
words what is coming and confirm before merging.

## 2. Merge
```bash
git merge --no-ff --no-commit upstream/main
node packages/mobile-ui/scripts/base-updates.mjs resolve
```
`resolve` settles the conflicts that have a rule:
- the project's own files (`project.config.json`, app icons in `apps/mobile/assets`, the Figma snapshots `figma-variables.json` and `figma-compare/figma.json`, `theme.css`, `figma-check-baseline.json`):
  **keeps the project's**;
- `figma-components.json`: keeps the project's entries and **adds the base's new components**;
- generated files (`app.json` and `figma.config.json`, whose project values `project.mjs` puts back, `components.md`, `figma-descriptions.json`, `tokens.md`, `tokens.json`,
  `docs/figma-guidelines/components.md`, `package-lock.json`): takes the base's, regenerated in step 3;
- `docs/figma-changes.md`: keeps both sides' entries.

What it lists under **MERGE BY HAND** is yours:
- **Look** in component code (classes, sizes, colours the project restyled in Figma) and **props the project added**:
  keep the project's (`git log upstream/main..HEAD -- <file>` shows its changes).
- **Behaviour** (fixes, accessibility, new props from the base, tests): take the base's.
- Both changed the same line: combine them; if they really contradict, ask the designer.
- Specs (`README.md`): keep the project's props, variants and `Allowed values`, take the base's other text, set
  `spec-version` above both sides'.
- `tokens/token-purposes.json`: keep the project's sentences, add the base's new keys.
- Scripts, skills, `CLAUDE.md`: take the base's unless the project changed them on purpose.
- Design rules: `default.md` is the base's, take it. `project.md`, `docs/screen-recipes.md` and the hand-written
  `docs/figma-guidelines/` files of a project with its own rules are the project's: keep them.
- `FIGMA-FIXES.md`, `PLAN.md`: keep both sides' entries.

No conflict markers may be left: `git diff --check` and `git grep -n '^<<<<<<<\|^>>>>>>>'`.

## 3. Regenerate
```bash
npm install
node packages/mobile-ui/scripts/project.mjs
npm run build:theme
npm run build:docs
```
`build:theme` rebuilds from the project's Figma snapshot; the project's colours must not change (`git diff
packages/mobile-ui/src/theme.css`). If they do, stop and tell the designer.

With the project's own rules (`designRules.source` = `project`): `node packages/mobile-ui/scripts/design-rules.mjs
--missing` lists the base's new rules and `git diff ORIG_HEAD -- docs/design-rules/default.md` the changed ones;
`npm run check` fails until they are decided. That is the designer's to-do (**design-rules**), don't copy them in yourself.

## 4. Check and commit
`npm run check`; fix failures in code, never by switching a rule off. Commit the merge locally: "Merge base template
updates (<date>): <main points>".

## 5. The Figma to-do (for the designer)
From the preview, in plain words with links:
1. **New base components:** open the base library, copy each into the project's file and restyle it. Copying gives it
   a new node ID: when the designer sends the link of the copy, add `"<base ID>": "<project ID>"` to `nodeOverrides`
   in `project.config.json` (from the links, `node-id=41234-567` → `41234:567`), run
   `node packages/mobile-ui/scripts/project.mjs` (it fails if an ID clashes) and **sync-from-figma**. Code Connect,
   the descriptions and check-figma then use the copy. The measuring in `figma-compare` reads variant nodes: re-read
   the new component's specimens in the project's file by name.
2. **Redrawn base components:** the same, replacing the project's old copy (keep its restyling).
3. **Base Figma changes** (the new sections of `docs/figma-changes.md`): the designer repeats what suits the
   project, then **check-figma** and **sync-from-figma**.
4. **Design rules** (only with the project's own rules): the IDs from `--missing` and the changed wording.

Until a new base component is copied in, its code works, but Code Connect and its description point at a node the
project's file doesn't have. check-figma reports it as deleted. That is expected.

## 6. Tell the designer
What came from the base, what you merged by hand and how, the Figma to-do, and the person's steps: GitHub Desktop →
**Publish branch** and a pull request; after the Figma work and the sync, publish Code Connect only if a
`*.figma.ts` changed and upload the guidelines only if `docs/figma-guidelines/` changed.

End with one line **Next step: …** (usually "GitHub Desktop → Publish branch").
