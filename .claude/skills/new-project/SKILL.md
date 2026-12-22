---
name: new-project
description: Set up a new client project from the mobile whitelabel template — a copy of this repository and a duplicate of the Figma library that keep every component mapped to code — by filling project.config.json (name, Figma file, GitHub repo, app name and IDs), checking with the component fingerprints that the duplicate kept the mapping, regenerating the links and committing locally. Use when the designer says "set up a new project", "new client", "start a project from the template".
---

# New project from the whitelabel template

This repository and the Figma file **Mobile App Library** are a template. Each project gets a copy of both.
Duplicating the Figma file keeps every node ID, variable and style, so the mapping (Code Connect, specs, descriptions,
snapshots) carries over. Only `project.config.json` and what is generated from it change. Never rewrite the Figma URLs
in `*.figma.ts`: they stay on the base file and `figma.config.json` maps them. The designer's side is in
`NEW_PROJECT_GUIDE.md`. Talk in plain words; keep use_figma results in the scratchpad, not in the repository.

## 0. What a person does first (check it, don't do it)
1. **Figma** (Vacuumlabs organization): open **Mobile App Library** → main menu → File → **Duplicate**, move the copy
   to the project's team and rename it ("Acme – Mobile App Library").
2. **GitHub** (Vacuumlabs organization): **New repository**, empty (no README, no .gitignore, no licence), private.
3. They give you three things: the project's **name**, the **Figma link** of the duplicate and the **GitHub repo
   URL**. Ask for whatever is missing (`AskUserQuestion`), never guess a URL.

## 1. Make the project's copy of the repository
Run it yourself, with the base repository's own address (`git remote get-url origin` here, or `upstream` if this is
already a project copy, which is then the wrong place to start: say so and stop):
```bash
git clone <base repo URL> "<parent folder>/<project slug>-mobile"
cd "<parent folder>/<project slug>-mobile"
git remote rename origin upstream
git remote add origin <project repo URL>
git config branch.main.remote origin
git config branch.main.merge refs/heads/main
npm install
```
If the designer opens the copy in a new session (it then loads the copy's own skills), give them the sentence to paste,
filled in with what they told you: *"Set up a new project. Name: Acme. Figma: https://… Repo: https://…"*. That
session continues from step 2.

`<parent folder>` is the folder that holds this repository. `upstream` stays the base, for later updates
(pull-base-updates). The two `git config` lines matter: the clone made `main` follow the base, and the rename keeps it
following `upstream/main`, so GitHub Desktop would compare with the base, see nothing to push and never offer
**Publish branch**. Check it: `git config branch.main.remote` must print `origin`. Work in the new folder from now on, and tell the designer to open it in Claude Code when you're done.

## 2. Point the copy at the project
Ask for the app's details, with these defaults:
- **App name** on the phone: the project's name, short (at most about 12 characters fit under the icon).
- **Bundle ID** for both stores: `com.<client>.<app>`, lowercase letters and digits. It cannot change after the
  first store release, so confirm it.
- **Slug** (`acme-bank`) and **scheme** for links (`acmebank`), derived from the name.

Edit `project.config.json` (keep `$comment`), then `node packages/mobile-ui/scripts/project.mjs`. It checks the
values and updates `packages/mobile-ui/figma.config.json` (Code Connect points at the new file) and
`apps/mobile/app.json` (name and IDs). A pasted Figma link with `?node-id=…` or `?m=auto&t=…` is fine: it is trimmed
to the file in `project.config.json` too.

If the Figma tools offer `create_session`, call it with the project's file key before the first Figma call and reuse its
ID. Send the scripts below to `use_figma` as they were printed; don't retype or shorten them.

## 3. Check that the duplicate kept the mapping
Inside `packages/mobile-ui`:
1. `node scripts/figma-fingerprints.mjs --script > <scratch>/fp.js`, run the printed code with `use_figma` on the
   **project's** file key (it only reads), save the returned JSON to `<scratch>/fp-result.json`.
2. `node scripts/figma-fingerprints.mjs --compare <scratch>/fp-result.json`.

Expected: "No component changed in Figma since the last sync (87 checked)." `MISSING IN FIGMA` means the link is not
a duplicate of the library, or components were deleted: stop and ask. `CHANGED` means the designer already edited
components: finish this skill, then run **sync-from-figma**.

3. Record the project's file in the snapshot: `node scripts/figma-components.mjs script`, run it with `use_figma` on
   the project's key (it only reads and returns just the components that differ from the snapshot, on a fresh
   duplicate `{"components":{},"unchanged":87}`), save the result and `node scripts/figma-components.mjs save <file>`.
   `git diff docs/figma-components.json` then shows only `source` (the file key, and the date on a later day).
   Anything else means the designer changed properties, see above.

## 4. Regenerate what depends on the project
1. `npm run build:docs`: the documentation links now point at the project's repository, the index at its Figma file.
2. Descriptions in the project's Figma file (they link to the base repository until now). This writes into Figma:
   ask for a yes, then follow `CLAUDE.md` → Writing to Figma (save a version, `node scripts/figma-docs.mjs script`,
   run it with `use_figma` on the project's key, log it in `docs/figma-changes.md`). The script is small: it sets the
   links and compares the texts by hash. On a fresh duplicate it returns `"textDiffers":[]` and `"missing":[]`, and
   that is all. `missing` with anything in it: stop, the file isn't a full duplicate. Texts that differ on a fresh
   duplicate mean the base's Figma file and its repository were out of step when the copy was made: say so, show one
   before → after, and on a yes write them with `figma-docs.mjs script <ids>`. Tell the designer to let the base's
   maintainer know, the next project will hit it too.

## 5. Restyle? Own templates?
Not every project does both (a product manager may want to prototype straight away). Ask both questions together
(`AskUserQuestion`), unless the designer already said:
1. **Will you restyle the design system in Figma** (colours, font, corner radius)?
   - **No, keep the default look** → `"theme": { "restyle": false }`. Steps 2 and 3 of `NEW_PROJECT_GUIDE.md` are skipped.
   - **Yes** → `"theme": { "restyle": true }`. Then see whether the file is restyled already: inside
     `packages/mobile-ui`, `node scripts/figma-tokens.mjs script`, run with `use_figma` on the project's key (it only
     reads). `same: true` → not yet, it comes later. Otherwise bring the theme now with **sync-from-figma** step 1.
2. **Do you have, or will you design, your own screen templates?**
   - **No, use the default ones** → `"ownTemplates": false` in `designRules`. The page `Templates`, the template screens
     and `docs/design-rules/default.md` stay as they are. Step 4 of the guide is skipped.
   - **Yes** → `"ownTemplates": true`. `designRules.source` stays `default` until the **design-rules** skill has the
     project's rules approved.

Write both answers into `project.config.json` and run `node packages/mobile-ui/scripts/project.mjs --check`, which
prints them. Either answer can change later: then do that step of the guide and update the field.

## 6. Check and commit
`npm run check`. Then build and open the app once: it installs as a separate app with the new name, next to the base
one. The first build takes several minutes. If the base app's Metro is running (port 8081 taken), build on another
port from `apps/mobile`: `npm run ios -- --port 8082` (from the root the arguments are lost). iOS then asks
*Open in "<app name>"?*: tap **Open**. Commit locally: "New project: <name>". Don't push. Check once more that
`git config branch.main.remote` prints `origin`.

## 7. Tell the designer what is left
- **Push**: GitHub Desktop → File → **Add Local Repository** → the new folder → **Publish branch** (later **Push
  origin**). If it shows only **Fetch origin**, `main` still follows the base: run the two `git config` lines of step 1.
- **Code Connect** for the new file: they say *"Run figma-publish"* (`CLAUDE.md` → Writing to Figma, the token
  goes into a macOS window).
- **Figma**: publish the library; upload all six files of `docs/figma-guidelines/` (Manage guidelines → Upload). The
  duplicate has no guidelines, they are not copied with the file.
- **Open the new folder** in Claude Code (Code tab → choose the folder). Work on the project happens there.
- **Their own to-do after that**, a numbered list in the order of `NEW_PROJECT_GUIDE.md`, only the steps their answers
  call for, each with the sentence to say:
  1. *(restyle: yes)* Restyle in Figma, then *"Check my Figma changes"*, *"Sync from Figma"* and *"Review the sync"*.
  2. *(own templates: yes)* Design them on the page `Templates`, then *"Code the templates"* and *"Define the design
     rules"*. Until then the default rules apply.
  3. Always last: *"New assignment"* with a Jira link or a brief.
  With two noes only the last one is left: prototypes use the base look and the default templates and rules.

End with one line **Next step: …** (usually "GitHub Desktop → Add Local Repository → Publish branch").
