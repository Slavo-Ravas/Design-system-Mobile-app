# New project guide

How to work with this repo, from setting up a client project to a finished prototype in the app. For designers and
PMs: you say what you want to Claude Code in plain words, and it does the technical work. You make the decisions.

## Why use it

You design in Figma as usual. Claude Code does the mechanical work: code, states, checks on iOS and Android and the
way back to Figma. You decide at each step.

| Without this repo | With it |
|---|---|
| A Figma prototype only clicks between static screens | A real app on a phone or simulator: data, forms, validation, keyboard, sheets, light and dark |
| Mostly the happy path gets designed | Loading, empty and error states are required, plus worst-case data (`?state=worst`), large text and screen readers |
| AI tools invent their own fonts, colours and spacing | The agent may use only library components and tokens; lint enforces it |
| Consistency depends on each person's discipline | Every screen is checked against the project's design rules; you decide on every difference |
| Figma and code drift apart | Changes go Figma → code with a review page you approve, and prototypes go back to Figma as library instances |
| Every project starts from zero | Duplicate, restyle, start prototyping; improvements to the base arrive with one command |

The result: from an assignment to something you can put in users' or the client's hands on a real phone in hours, not
days. Developers get a prototype built from the components they will use, so the handoff is a review, not a
translation.

## The steps

```
Set up a project ─▶ Restyle in Figma ─▶ Bring it into code ─▶ Templates + design rules ─▶ Assignment ─▶ Prototype ─▶ Back to Figma
  (once)              (designer)           (Claude Code)          (design, code, decide)     (5 phases, you decide each)   (new Figma page)
```

| Step | You say to Claude Code | Skill |
|---|---|---|
| [1. Start a project](#1-start-a-project) | *"Set up a new project"* + Figma link + repo URL | `new-project` |
| [2. Restyle in Figma](#2-restyle-in-figma) | *"Check my Figma changes"* | `check-figma` |
| [3. Bring changes into code](#3-bring-changes-into-code) | *"Sync from Figma"*, then *"Review the sync"* | `sync-from-figma`, `review-sync` |
| [4. Templates and design rules](#4-screen-templates-and-design-rules) | *"Code the templates"*, then *"Define the design rules"* | `figma-to-prototype`, `design-rules` |
| [5. Assignment to prototype](#5-from-an-assignment-to-a-prototype) | *"New assignment"* + Jira link or brief | `ui-design-flow` |
| …or Figma screens to prototype | *"Make these screens clickable"* + Figma links | `figma-to-prototype` |
| [6. Prototype to Figma](#6-prototype-back-to-figma) | *"Redraw the prototype in Figma"* | `prototype-to-figma` |
| [7. Updates from the base](#7-updates-from-the-base-template) | *"Pull base updates"* | `pull-base-updates` |

## Keeping the default look and templates

Not every project restyles the library or designs its own templates (for example a product manager who wants to
prototype straight away). In step 1 Claude Code asks two questions:

| Question | No | Yes |
|---|---|---|
| Will you restyle the design system in Figma? | Skip steps 2 and 3: the project keeps the default look | Steps 2 and 3 |
| Do you have, or will you design, your own screen templates? | Skip step 4: the default templates and rules apply | Step 4 |

With two noes you go from step 1 straight to step 5. You still duplicate the Figma file and the repo, so prototypes
can go back to Figma (step 6) and you can restyle or add templates later.

## Before you start (once per computer)

- **Install:** the Claude desktop app (Claude Code runs in its **Code** tab), GitHub Desktop, Figma desktop,
  Node.js (LTS), Xcode with the iOS Simulator and, for Android, Android Studio with an emulator. If you're unsure,
  open the repo in Claude Code and say *"Check that this computer is ready"*.
- **Access:** the project's GitHub repo, edit rights on its Figma file; Jira (read) for assignments; Mobbin is
  optional (research).
- **Connect** Figma and Atlassian (Jira) in the Claude app's connectors, so Claude Code can read them.
- **Open the project:** in the Code tab, choose the project folder.

**How it works with Claude Code**
- It stops and asks whenever there is a decision. At the end of every step it says **Next step: …**, the one thing
  to do next. Answer in your own language; files stay in English.
- It saves its work as local commits. **You** publish them: GitHub Desktop → **Push origin**.
- It never pushes, publishes, writes to Figma without your yes, or types passwords or tokens. Those steps are yours
  (see the end of this guide).
- Nothing reaches GitHub or the published Figma library until you push or publish, so a wrong turn is easy to undo:
  say *"Undo your last change"*.

## 1. Start a project

Once per client. The repo and the Figma file **Mobile App Library** are a template: you copy both, and the copy
keeps every link between Figma components and code.

**You:**
1. Figma: open **Mobile App Library** → main menu → File → **Duplicate**. Move the copy to the project's team and
   rename it ("Acme – Mobile App Library").
2. GitHub: create an **empty** repo for the project in the Vacuumlabs organization, private, with no README and no
   .gitignore (`vacuumlabs/acme-mobile`).

**Claude Code** (in this repo): say *"Set up a new project"* with the project's name, the Figma link of the copy and
the repo URL. It:
- copies the base repo into a new folder next to this one (`acme-mobile`) and points it at your new repo. The base
  stays connected as `upstream`, so you get its updates later (step 7);
- asks for the app's name on the phone and its store ID (`com.acme.bank`; it can't change after the first release).
  Everything about the project goes into one file, `project.config.json`;
- checks that every component survived the Figma copy;
- writes the component descriptions into your Figma file (with your yes) and builds the app once. The first build
  takes several minutes; the app installs next to the base one under the new name. If iOS asks *Open in "<app
  name>"?*, tap **Open**;
- asks whether you'll restyle the design system and whether you'll have your own screen templates
  ([see above](#keeping-the-default-look-and-templates)), remembers both answers and gives you your to-do: only the
  steps of this guide that apply to you, each with what to say.

**You, at the end:**
1. GitHub Desktop → File → **Add Local Repository** → the new folder → **Publish branch**. (If it offers only
   **Fetch origin**, tell Claude Code: the copy still follows the base repo, and it fixes that.)
2. Figma: publish the library and upload all six guideline files from `docs/figma-guidelines/`. Guidelines aren't
   copied when you duplicate the Figma file, so the copy has none ([how](#guidelines-manage-guidelines)).
3. Code Connect for the new file: say *"Run figma-publish"* and paste your Figma token into the window that opens
   ([how](#code-connect-figma-publishsh)).
4. Open the new folder in Claude Code (Code tab → choose the folder). The project's work happens there.

## 2. Restyle in Figma

Change the **variables**. Everything that uses them follows, in Figma and in code.

| What | Where in Figma | Note |
|---|---|---|
| Colours | `3. Mode` → `base/*` (Light and Dark) | Keep the `base/*` names: they are the code tokens |
| Font | `2. Theme` → `font/font-sans`, `font/font-mono` | Any Google font; the app then loads its files (Claude Code does it in the sync) |
| Corner radius | `2. Theme` → `radius/*`, `elements/*/…-radius` | |
| Text sizes | `2. Theme` → `text/<size>/font-size`, `line-height` | |
| Shadows | `2. Theme` → `shadow/*` | |
| Spacing, control heights | don't change | Touch areas and the 48 px minimum depend on them |

**App icon and splash screen:** export them from Figma (icon 1024 × 1024 PNG without transparency, Android
foreground and background layers, splash logo) and give them to Claude Code: *"Use these as the app icon"*.

**Changing components** is fine (sizes, padding, children, new variants and properties). Four rules keep the link
to code:
- **Edit components, don't redraw them.** A redrawn component loses its link. Deleted one by mistake? Restore it
  from version history.
- **Only variables and styles,** no raw hex colours or loose pixel values.
- **Variant values in lowercase** (`default`, `true`/`false`), and **rename a property only on purpose:** it renames
  the prop in code too.
- **New component:** *"Check my Figma changes"* lists every new component in the library (`NEW …`), and the sync
  picks them up from there. Send its link to Claude Code only if the check doesn't list it (a component named `_…`
  or `… Example …`).

**Before syncing,** say *"Check my Figma changes"*. Claude Code reads the file (changes nothing) and lists what would
break the link to code, with links to the layers. Fix them and check again.

## 3. Bring changes into code

1. Say *"Sync from Figma"*. Claude Code finds the changed components (it compares each with its fingerprint from the
   last sync), asks, then updates the theme and each component, measures them against Figma on the iOS Simulator and
   the Android emulator in light and dark, runs the checks and commits locally. Differences it keeps on purpose go
   to `FIGMA-FIXES.md`.
2. Say *"Review the sync"*. You get one page: theme colours before → after, and each changed component with its
   pictures and measurements against Figma. Mark each **Approved** or **Needs changes**, click **Copy feedback** and
   paste it back into Claude Code.
3. When everything is approved, go through [After every sync](#after-every-sync).

**A large sync runs in rounds**, each followed by a review (step 2):
1. the theme and property changes (renamed props, new variants);
2. design-only changes (sizes, padding, colours of existing components);
3. new components;
4. docs (component descriptions in Figma, guidelines).

Claude Code says which round comes next at the end of each one.

### After every sync

| Step | When |
|---|---|
| Push: GitHub Desktop → **Push origin** | Always |
| Publish the library in Figma | Always |
| Code Connect: say *"Run figma-publish"* ([how](#code-connect-figma-publishsh)) | Only if a `*.figma.ts` file changed |
| Upload the guidelines: all six files, Replace ([how](#guidelines-manage-guidelines)) | Only if `docs/figma-guidelines/` changed |

Claude Code tells you which of these apply to this sync.

## 4. Screen templates and design rules

New screens stay consistent because they follow **design rules** (layout, spacing, type, touch, behaviour, formats,
copy, accessibility, charts and 6 screen recipes), not because someone copies the nearest screen. The rules come
from your **screen templates**.

Until you do this step, the base template's **default rules** apply (`docs/design-rules/default.md`). They are good
enough for wireframes and quick drafts for PMs, but they are the base's, not your project's.

1. **Design the templates** in Figma on the page `Templates`: Sign-in, Overview, List, Detail, Form, Settings, in
   your theme. The page already has the base's 6 templates to start from. Checklist:
   [`docs/templates.md`](docs/templates.md) (only library instances, auto layout, variables, realistic content, the
   states as extra frames).
2. **Code them:** say *"Code the templates"* with the link to the page. Claude Code changes the template screens of
   the app to match, with every state, and tells you what the frames didn't decide.
3. **Define the rules:** say *"Define the design rules"*. Claude Code checks the templates can be read, derives the
   rules from them, and asks you about everything the templates don't show or contradict (a few rounds of short
   questions). You approve the result; from then on only your project's rules apply.

When you change a template later, say *"Update the design rules"*: it asks only about what changed. Every screen that
comes from Figma later is checked against the rules; where it differs, you decide: an exception, a rule change, or
a fix in Figma.

## 5. From an assignment to a prototype

Say *"New assignment"* and paste the **Jira link** (or a written brief). Claude Code works in five phases and stops
after each one for your decision. Nothing moves on without your OK.

| Phase | Claude Code prepares | You decide |
|---|---|---|
| 1. Understanding | User story: goal, scope, acceptance criteria, open questions | Answer the questions, approve the story |
| 2. Research | How comparable apps solve it, facts vs assumptions | Do the findings match reality? |
| 3. User flow | Flow diagram, edge cases, list of screens and states | Which screens get three variants |
| 4. Variants | Three different versions of each chosen screen, clickable in the app, with pros and cons | Pick one per screen, or a mix |
| 5. Prototype | The clickable prototype with every state | Approve; redraw it in Figma? (step 6) |

- **Name:** the Jira key and title, e.g. `orb-142-trip-report`; without a ticket, a short name from the assignment.
  It's used everywhere: documents in `docs/research/<name>/`, the prototype's screens in
  `apps/mobile/src/app/<name>/`, the git branch and the Figma page.
- **One app:** a prototype is a set of screens inside the project's app, not an app of its own (each phone app needs
  its own build, which takes minutes). Prototype screens open without signing in.
- **Own branch:** each assignment lives on its own **git branch** with that name, so `main` stays clean and
  assignments don't mix. To share it, push the branch in GitHub Desktop (**Publish branch**). It goes into `main`
  only if you decide so ([Finish the assignment](#finish-the-assignment-git)). To drop a test, delete the branch.
- **Later:** say *"Continue the assignment orb-142-trip-report"*. It picks up where you stopped.
- **Skip a phase:** *"Skip research"*. It notes the risk.
- **Look at the prototype:** say *"Show me the prototype"*. It opens on the iOS Simulator next to the chat, on the
  **All states** screen: every state (loading, empty, error, open sheets, worst-case data) opens with one tap, and
  each has its own link (`acme://orb-142-trip-report/list?state=empty`) a colleague who runs the app can open.
- **Already have screens in Figma?** Skip the phases: say *"Make these screens clickable"* with the Figma links.

The prototype uses only the library's components and the project's theme. If something is missing, Claude Code
builds it from existing components and tells you; it could become a library component later.

### Finish the assignment (git)

At the hand-over of phase 5 Claude Code tells you where the assignment's branch stands: **pushed** or not, **merged
into `main`** or not. Then:

| Situation | What to do |
|---|---|
| Not pushed yet | GitHub Desktop → **Publish branch** (later **Push origin**) |
| You want to share it or have it reviewed on GitHub | Open a **pull request** (GitHub Desktop → **Create Pull Request**); it is merged on GitHub when approved |
| It's only for you, no review needed | A **local merge** is enough: say *"Merge the assignment into main"*, then **Push origin** on `main` |
| It is merged (either way) | A pull request isn't needed any more. Switch to `main` (GitHub Desktop → Current branch → `main`) and delete the assignment's branch (Branch → Delete) |

### Show it to the client

The client can click through the prototypes on their own phone, with no backend. Their version of the app has only a
list of the prototypes you marked as ready; the sample app, the library and the tools for states are left out.

1. Say *"Mark the prototype orb-142-trip-report ready for the client"*. Claude Code asks for one sentence that
   introduces it. Until then the client's list doesn't show it.
2. Try it yourself first: connect your iPhone with a cable and say *"Put the client version on my phone"*.
3. Send it: iPhone through **TestFlight**, Android through an **installation link**. Both need accounts that a person
   sets up once. What is needed, the steps and the texts for Apple: [`docs/client-testing.md`](docs/client-testing.md).

## 6. Prototype back to Figma

Say *"Redraw the prototype in Figma"* (Claude Code also offers it at the end of phase 5). It asks before writing, then
in the project's Figma file it:
- adds a new page named after the assignment (`🧪 orb-142-trip-report`); nothing else in the file changes;
- asks whether to draw light, dark or both (one mode is usually enough: you can switch any frame's mode in Figma);
- shows you the flows it found (steps and their states) so you can correct them before it draws;
- draws every state from All states as its own 375 × 812 frame, built only from library components with auto layout
  and variables;
- lays each flow out in its own section: the steps from left to right with labels and arrows, the states of each step
  below it;
- lists anything the library couldn't do.

You continue designing on that page.

## 7. Updates from the base template

When the base template improves (new components, fixes, rules), say *"Pull base updates"* in the project's folder.
Claude Code says what is coming, merges it, keeps your theme, app name and Figma state, runs the checks and gives you
a **Figma to-do**: Figma files can't be merged, so you repeat the base's Figma changes you want and copy new base
components into your file (send Claude Code the link of each copied component). Your design rules stay yours; rules
the base added are on the to-do for *"Update the design rules"*.

## When something goes wrong

| Problem | Say to Claude Code |
|---|---|
| GitHub Desktop offers only **Fetch origin**, no **Publish branch** | *"GitHub Desktop doesn't offer Publish branch"* |
| GitHub shows a red ✗ after a push (the checks failed) | *"The checks failed, fix it"* |
| The check lists a component as deleted or redrawn | Restore it from Figma's version history, or tell Claude Code it was on purpose |
| The app looks different from Figma | *"Compare <component> with Figma"*; a difference kept on purpose goes to `FIGMA-FIXES.md` |
| A new screen doesn't feel like the others | *"Check this design against our rules"* |
| The prototype doesn't open | *"The prototype won't start"* |
| A component you need doesn't exist | Design it in the Figma library, then *"Sync from Figma"* |
| Claude Code did something you didn't want | *"Undo your last change"* (nothing is pushed until you push) |

## What only a person does

- **Push** to GitHub (GitHub Desktop → Push origin).
- **Publish** the Figma library and upload the guidelines (`docs/figma-guidelines/`), see below.
- **Code Connect** (shows the code of each component in Figma Dev Mode), see below.
- Store builds and store submissions.
- Anything with passwords or tokens.

### Guidelines (Manage guidelines)

The guidelines tell the Figma agent how to design with this library. **Always upload all six files** in
`docs/figma-guidelines/` (every file except `README.md`), so nobody has to work out which ones changed.

1. Open the project's library file in Figma and press **⌘K** → **Manage guidelines** (or main menu → Library →
   Manage guidelines).
2. **Upload** the six files. If a file is already there, choose **Replace**.
3. Click **Apply changes**.
4. Publish the library.

- Guidelines **aren't copied** when the Figma file is duplicated: a new project's file has none until you upload
  them.
- If **Manage guidelines** isn't in the menu, your organization doesn't have the beta yet. Skip this step and tell
  the team.

### Code Connect (figma-publish.sh)

It works only on a Figma **Organization** or **Enterprise** plan.

1. **Create a token** (once; you can reuse it until it expires): Figma → **Settings** → **Security** → **Personal
   access tokens** → **Generate new token**. Scopes: **Code Connect: Write** and **File content: Read**. Copy it
   and keep it in your password manager.
2. **Publish the Figma library first**, so Figma knows the components the script links to.
3. Say *"Run figma-publish"*. Claude Code starts `packages/mobile-ui/scripts/figma-publish.sh` in a terminal tab
   next to the chat.
4. A **window asks for the token**. It may be hidden behind other windows: if nothing happens, press ⌘Tab or look
   behind the Claude window. Paste the token (⌘V) and click **OK**. Nothing is typed into the terminal, and Claude
   Code never sees the token.
5. After a test run a second window asks whether to publish (**Zverejniť šablóny Code Connect vo Figme?**): click
   **Zverejniť**.
6. It's done when the script prints **✅ Hotovo.** If it prints ❌, paste the message into Claude Code.

More detail: which component to use and how screens behave is in `DESIGN_SYSTEM.md`; each skill's steps are in
`.claude/skills/<name>/SKILL.md`.
