# New project guide

How to work with this repository, from a new client project to a finished prototype in the app. For designers and
PMs: you say what you want to Claude Code in plain words, it does the technical work, you make the decisions.

```
Start a project ─▶ Restyle in Figma ─▶ Bring it into code ─▶ Templates + design rules ─▶ Assignment ─▶ Prototype ─▶ Back to Figma
   (once)             (designer)          (Claude Code)          (design, code, decide)     (5 phases, you decide each)   (new Figma page)
```

| Step | You say to Claude Code | Skill |
|---|---|---|
| [1. Start a project](#1-start-a-project) | *"Set up a new project"* + Figma link + repo URL | `new-project` |
| [2. Restyle in Figma](#2-restyle-in-figma) | *"Check my Figma changes"* | `check-figma` |
| [3. Bring changes into code](#3-bring-changes-into-code) | *"Sync from Figma"*, then *"Review the sync"* | `sync-from-figma`, `review-sync` |
| [4. Templates and design rules](#4-screen-templates-and-design-rules) | *"Build these template screens"*, then *"Define the project's design rules"* | `figma-to-prototype`, `design-rules` |
| [5. Assignment to prototype](#5-from-an-assignment-to-a-prototype) | *"New assignment"* + Jira link or brief | `ui-design-flow` |
| [6. Prototype to Figma](#6-prototype-back-to-figma) | *"Draw these screens in Figma"* | `prototype-to-figma` |
| [7. Updates from the base](#7-updates-from-the-base-template) | *"Pull base updates"* | `pull-base-updates` |

## Before you start (once per computer)

- **Install:** the Claude desktop app (Claude Code is its **Code** tab), GitHub Desktop, Figma desktop, Node.js (LTS),
  Xcode with the iOS Simulator and, for Android, Android Studio with an emulator. Unsure? Open the repository in
  Claude Code and say *"Check that this computer is ready"*.
- **Access:** the project's GitHub repository, edit rights on its Figma file, Jira (read) for assignments. Mobbin is
  optional (research).
- **Connect** Figma and Atlassian (Jira) in the Claude app's connectors, so Claude Code can read them.

**How it works with Claude Code**
- It stops and asks whenever there is a decision, and ends every step with **Next step: …**, the one thing to do next.
  Answer in your own language; files stay in English.
- It saves its work as local commits. **You** publish them: GitHub Desktop → **Push origin**.
- It never pushes, publishes, writes to Figma without your yes, or types passwords or tokens.
- Nothing reaches GitHub or the published Figma library until you push or publish, so a wrong turn is easy to undo:
  say *"Undo your last change"*.

## 1. Start a project

Once per client. This repository and the Figma file **Mobile App Library** are a template: the project gets a copy of
both, and the copy keeps every link between Figma components and code.

**You:**
1. Figma: open **Mobile App Library** → main menu → File → **Duplicate**. Move the copy to the project's team and
   rename it ("Acme – Mobile App Library").
2. GitHub: **New repository** in the Vacuumlabs organization, private and **empty** (no README, no .gitignore).

**Claude Code** (in this repository): say *"Set up a new project"* with the project's name, the Figma link of the copy
and the repository URL. It makes the project's copy of the code in a new folder next to this one, asks for the app's
name on the phone and its store ID (`com.acme.bank`, it can't change after the first release), checks that every
component survived the Figma copy, writes the component descriptions into your Figma file (with your yes) and builds
the app once. Everything about the project is in one file, `project.config.json`.

**You, at the end:**
1. GitHub Desktop → File → **Add Local Repository** → the new folder → **Publish repository**.
2. Figma: publish the library and upload the guidelines ([how](#guidelines-manage-guidelines)). The copy has none:
   guidelines aren't copied with the file.
3. Code Connect for the new file: say *"Publish Code Connect"* ([how](#code-connect-figma-publishsh)).
4. Open the new folder in Claude Code (Code tab → choose the folder). The project's work happens there.

## 2. Restyle in Figma

Change the **variables**. Everything that uses them follows, in Figma and in code.

| What | Where in Figma | Note |
|---|---|---|
| Colours | `3. Mode` → `base/*` (Light and Dark) | Keep the `base/*` names: they are the code tokens |
| Corner radius | `2. Theme` → `radius/*`, `elements/*/…-radius` | |
| Text sizes | `2. Theme` → `text/<size>/font-size`, `line-height` | |
| Shadows | `2. Theme` → `shadow/*` | |
| Font | `2. Theme` → `font/font-sans`, `font/font-mono` | Any Google font; the app then loads its files, Claude Code does it in the sync |
| Spacing, control heights | don't change | Touch areas and the 48 px minimum depend on them |

**App icon and splash screen:** export them from Figma (icon 1024 × 1024 PNG without transparency, Android
foreground and background layers, splash logo) and give them to Claude Code: *"Use these as the app icon"*.

**Changing components** is fine (sizes, padding, children, new variants and properties). Four rules keep the link to
code:
- **Edit components, don't redraw them.** A redrawn component loses its link. Deleted one by mistake? Restore it from
  the version history.
- **Only variables and styles,** no raw colours or loose pixel values.
- **Variant values in lowercase** (`default`, `true`/`false`), and **rename a property only on purpose**: it renames
  the prop in code too.
- **New component:** the check below lists it (`NEW …`) and the sync picks it up.

**Before syncing,** say *"Check my Figma changes"*. Claude Code reads the file (changes nothing) and lists what would
break the link to code, with links to the layers. Fix them and check again.

## 3. Bring changes into code

Say *"Sync from Figma"*. Claude Code lists the changed components and asks, then updates the theme and each component,
measures them against Figma on the iOS Simulator and the Android emulator in light and dark, runs the checks and
commits locally. Differences it keeps on purpose go to `FIGMA-FIXES.md`. At the end you get one page with the
theme before and after and every changed component next to its measurements: mark each **Approved** or **Needs
changes**, click **Copy feedback** and paste it back (*"Review the sync"* opens it again).

### After every sync

| Step | When |
|---|---|
| Push: GitHub Desktop → **Push origin** | Always |
| Publish the library in Figma | Always |
| Code Connect: *"Publish Code Connect"* ([how](#code-connect-figma-publishsh)) | Only if a `*.figma.ts` file changed |
| Upload the guidelines, all six files ([how](#guidelines-manage-guidelines)) | Only if `docs/figma-guidelines/` changed |

Claude Code tells you which of these apply.

## 4. Screen templates and design rules

New screens stay consistent because they follow **design rules** (layout, spacing, type, behaviour, copy, formats,
accessibility, charts) and six **screen recipes** (list, detail, form, overview, settings, sign-in), not because
someone copies the nearest screen. The base has default rules (`docs/design-rules/default.md`) that are good enough
for wireframes and the first prototypes.

To give the project its own:
1. Restyle the frames on the Figma page **Templates** to the project's look.
2. *"Build these template screens"* + the Figma links: Claude Code updates the sample app's screens to match.
3. *"Define the project's design rules"*: Claude Code goes through every default rule against your templates, asks
   about what they don't show, and writes `docs/design-rules/project.md`. From then on the project's rules apply
   (`project.config.json` → `designRules`).

## 5. From an assignment to a prototype

Say *"New assignment"* with a Jira link or a written brief. Claude Code works in five phases and waits for your
approval after each:
1. **Understanding:** goals, users, open questions.
2. **Research:** how other apps solve it (Mobbin, if connected).
3. **User flow:** the screens and how they connect.
4. **Variants:** three versions of the key screens, clickable in the app.
5. **Prototype:** the chosen variant with every state (loading, empty, error, long texts), on the iOS Simulator.

*"Continue <assignment>"* picks up where you stopped. When it's done, GitHub Desktop → **Publish branch** and a pull
request.

## 6. Prototype back to Figma

*"Draw these screens in Figma"*: Claude Code draws the prototype's screens into a new Figma page, built only from
library instances with auto layout and variables, each state as its own frame, light and dark. It asks before writing.

## 7. Updates from the base template

When the base gets new components, fixes or rules, say *"Pull base updates"* in the project's folder. Claude Code says
what is coming, merges the code (your theme, app name and settings stay), checks everything and commits locally. Figma
files can't be merged, so you get a **Figma to-do**: new base components to copy into your file and restyle, and base
Figma changes to repeat if they suit the project. Send Claude Code the link of each copied component.

## When something goes wrong

| Problem | What to do |
|---|---|
| The check lists a component as deleted or redrawn | Restore it from Figma's version history, or tell Claude Code it was on purpose |
| The app looks different from Figma | *"Compare <component> with Figma"*; a difference on purpose goes to `FIGMA-FIXES.md` |
| `npm run check` fails | Tell Claude Code; it fixes the code, never switches a check off |
| You pushed something wrong | *"Undo the last commit on GitHub"*; it explains the safe way |

## What only a person does

- Pushing to GitHub, publishing the Figma library, uploading guidelines, publishing Code Connect, store builds and
  store submissions.
- Signing in anywhere and typing passwords or tokens.

### Guidelines (Manage guidelines)

Guidelines tell Figma's own AI how to design with the library. They are the six `.md` files in `docs/figma-guidelines/`
(everything except the README).
1. Open the project's library in Figma, ⌘K → **Manage guidelines…** (main menu → Library → Manage guidelines).
2. **Upload** all six files; where a file is already there, choose **Replace**. **Apply changes**.
3. Publish the library.

### Code Connect (figma-publish.sh)

Code Connect shows the real code of a component in Figma's Dev Mode. Say *"Publish Code Connect"*: Claude Code starts
`packages/mobile-ui/scripts/figma-publish.sh` in the Terminal panel. A macOS window asks for your Figma token (Figma →
Settings → Security → **Personal access tokens** → Generate, with **Code Connect: write** and **File content: read**;
the window may open behind other windows). It runs a test first, asks you to confirm, publishes and ends with
"✅ Hotovo.". Claude Code never sees the token.
