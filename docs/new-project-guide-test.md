# Live test of the new-project guide

A run of `NEW_PROJECT_GUIDE.md` §1 and the `new-project` skill on a real duplicate, 17 Dec 2026, after the four
alignment steps (base `main` at `5204db6`).

| | |
|---|---|
| Figma duplicate | `1KiNymrCtiN1Aoj6dbapMO` "Mobile App Library New project" |
| GitHub repo | `Slavo-Ravas/Mobile-App-Library-New-project` (empty, private) |
| Local copy | `~/Desktop/new-project-mobile` |
| App | "New Project", `com.vacuumlabs.newproject`, scheme `newproject` |

## What the designer did
1. Duplicated the Figma file, created the empty repo and sent both links. The app's name and ID were not sent; the
   skill asked for them with two suggested defaults. ✅ as designed.

## What Claude Code did, step by step
| Step (skill) | Result |
|---|---|
| 1. Clone, `upstream` / `origin`, the two `git config` lines | ✅ `git config branch.main.remote` prints `origin` |
| 1. `npm install` | ✅ |
| 2. `project.config.json` + `project.mjs` | ✅ `app.json` and `figma.config.json` updated; the link's `?m=auto&t=…` was dropped in `figma.config.json` |
| 3. Fingerprints on the duplicate | ✅ "No component changed in Figma since the last sync (87 checked)." |
| 3. Component snapshot `figma-components.mjs save` | ✅ only `fileKey` changed (`exported` was already today) |
| 4. `npm run build:docs` | ✅ descriptions and `components.md` now link to the project's repo |
| 4. Descriptions written into the project's Figma | ✅ with the designer's yes, version saved first; 87 of 87 links point at the project's repo (read back), logged in `docs/figma-changes.md` |
| 5. `npm run check` | ⚠ first run: 2 toast tests timed out; ✅ on the second run (204 passed) |
| 5. `npm run ios` | ✅ "New Project" (`com.vacuumlabs.newproject`) installs next to the base app and opens on Sign-in; built on port 8082 (finding 5) |
| 5. Commit "New project: New Project" | ✅ `683a097`, not pushed; `git config branch.main.remote` prints `origin`, `git status -sb` shows `origin/main [gone]` until the first publish |

## Findings
1. **Tracking parameters kept in the config.** The pasted link `…/Mobile-App-Library-New-project?m=auto&t=…` is stored
   as-is in `project.config.json` → `figmaFile`. `figma.config.json` gets the clean URL, so nothing breaks; but
   `project.mjs` could store the clean URL too. *Proposal: `project.mjs` drops the query from `figmaFile`.*
2. **The component snapshot passes ~9 KB through the agent.** `figma-components.mjs script` returns every component's
   variants and properties; the agent has to copy the whole result into a file for `save`. It worked, but it is slow
   and a copying mistake would change names in the snapshot. The fingerprint check already proves the properties are
   unchanged (87 checked, the properties are part of the hash). *Proposal: on a fresh duplicate the skill only sets
   `source.fileKey` and `exported` (a small `figma-components.mjs set-file <key>`), and runs the full snapshot only
   when the fingerprints report CHANGED.*
3. **The skill text says "fileKey and date"**, but the date only changes on a later day. Harmless. *Proposal: say "only
   `source` (the file key, and the date if it is a later day)".*
4. **Flaky toast tests in a fresh copy.** The first `npm run check` after `npm install` failed: two tests in
   `toast.test.tsx` passed the 5 s limit (the first run compiles everything). Both passed on rerun. A designer seeing
   "check failed" on a fresh project would think the copy is broken. *Proposal: a longer timeout for that test file.*
5. **The base app's Metro already running.** With the base app open (Metro on 8081), `npm run ios` in the new folder
   competes for the same port. The guide doesn't mention it. *Proposal: the skill starts the new project on its own
   port, or tells the designer to close the base app's terminal first. The port has to be passed inside
   `apps/mobile` (`npm run ios -- --port 8082`): from the root, `npm run ios -- --port 8082` loses the arguments
   because the root script calls the workspace's script.*
6. **The descriptions script is over the 50 KB limit.** `figma-docs.mjs script` printed 56 KB, so it has to be sent in
   parts, and the agent copies 56 KB of text through two calls. In a fresh duplicate the texts are already the base's:
   only the documentation link changes. Here a small script (5 KB) set the links and checked every text by hash (87
   of 87 the same). *Proposal: `figma-docs.mjs script --links-only` for a new project (texts compared by hash, the
   full texts only for those that differ), and the full script split into parts by itself when over 50 KB.*
7. **iOS asks "Open in “New Project”?"** when the new app is launched while the base app is in front (both use the
   development client). One tap on Open; worth a line in the guide so the designer isn't surprised.

## What is left for the designer (guide §1, "You, at the end")
1. GitHub Desktop → File → **Add Local Repository** → `~/Desktop/new-project-mobile` → **Publish branch**.
2. Figma: publish the library and upload the six guideline files from `docs/figma-guidelines/`.
3. *"Run figma-publish"* for Code Connect.
4. Open `new-project-mobile` in Claude Code.

## Fixed after the test (branch `new-project-test-fixes`)
| # | Fix |
|---|---|
| 1 | `project.mjs` trims the Figma link in `project.config.json` too; `--check` flags a link with a query |
| 2 | `figma-components.mjs script` returns only the components that differ from the snapshot (`{"components":{},"unchanged":87}` on this duplicate, checked on it); `save` keeps the rest |
| 3 | The skill says "only `source` (the file key, and the date on a later day)" |
| 4 | `testTimeout: 30_000` for every test (`apps/mobile/jest.config.js`), since the first run in a fresh copy compiles everything |
| 5 | The skill: build on port 8082 from `apps/mobile` when the base Metro runs |
| 6 | `figma-docs.mjs script` is 6 KB: it sets the links and compares the texts by hash (checked on this duplicate: 0 links to change, no text differs); `script <ids>` writes texts in parts under 45 KB (`--part N`) |
| 7 | The skill and the guide mention *Open in "<app name>"?* and the minutes of the first build |

## Verdict
The mapping survives the duplicate: all 87 components matched, the links and the app follow `project.config.json`,
and nothing had to be fixed by hand. The findings are about speed and surprises (big scripts through the agent, a
flaky first test run, the Metro port), not about the link between Figma and code.
