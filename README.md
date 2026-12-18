# VL Mobile Kit

**A design system template for Vacuumlabs client projects on iOS and Android, where the Figma library and the code
library are one thing.**

Every component in the Figma file **Mobile App Library** has a React Native twin in `@vacuumlabs/mobile-ui` with the
same name, properties and tokens, linked by Code Connect. Figma decides how things look; this repo decides how they
behave. For each new project, the Figma file and this repo are duplicated and restyled to the client's brand, and the
link between them stays, so no project starts from zero.

Its main job is **prototyping with AI**: Claude Code turns a Jira ticket, a brief or Figma screens into a clickable app
on the iOS Simulator, an Android emulator or a phone, built only from the library, with loading, empty and error
states, light and dark themes, large text, screen-reader checks and checks against the project's design rules. The
prototype can then be redrawn in Figma from library instances, so the designer keeps working where they left off.

**Who it's for:** designers and PMs (prototypes, via Claude Code; start with [`NEW_PROJECT_GUIDE.md`](NEW_PROJECT_GUIDE.md)),
developers (a prototype built from the components the app will use, each with a spec and its code in Figma's Dev Mode)
and AI agents ([`CLAUDE.md`](CLAUDE.md), [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md)).

**What it isn't:** a production app, and not a published package. The sample app (a tracker of company expenses) and
the prototypes in `apps/mobile` are for testing ideas and handing them over, not for the App Store or Google Play.
Everything in them is made up and kept in memory.

## The library

- 78 components (actions, forms, navigation, content, feedback, charts) and five icon sets, in light and dark.
- Every component has a spec, stories, tests and a Code Connect template, so Figma's Dev Mode shows its real code.
- Design rules and six screen recipes keep new screens consistent; the same screens are drawn in Figma.
- Checks that run on every change: lint rules that stop hard-coded colours and sizes, types, tokens against Figma,
  specs against code and Figma, tests (including screen readers on every screen).

## Where things are

| Path | What |
|---|---|
| `packages/mobile-ui` | The library: tokens and components |
| `packages/mobile-ui/docs/components.md` | Every component with what it is for and a link to its spec (generated) |
| `packages/mobile-ui/docs/components.json` | The same as data: props, allowed values, keys and rules with how they are checked (generated) |
| `packages/mobile-ui/docs/tokens.md` | Every colour, size, radius and shadow with what it is for (generated) |
| `llms.txt` | Where an agent or a documentation crawler starts: links to the index, tokens and every spec (generated) |
| `apps/mobile` | The sample app, the component catalog and the screens that are measured against Figma |
| `project.config.json` | Which project this copy is: name, Figma file, repository, app name and IDs |
| `docs/design-rules/` | The design rules every new screen follows |
| `DESIGN_SYSTEM.md` | How to build a prototype: which component, how screens behave, the screen recipes |
| `docs/templates.md` | Checklist for the screen templates in Figma, from which the design rules come |
| `docs/figma-guidelines/` | Guidelines for Figma's AI, uploaded by hand |
| `docs/figma-changes.md` | Every change written into Figma, before and after |
| `FIGMA-FIXES.md` | Differences between Figma and code, and what to fix in Figma |
| `PLAN.md` | Decisions and progress (in Slovak) |
| `.claude/skills/` | Step-by-step work for Claude Code: Figma sync, screens, design rules, new projects |
| `evals/` | Tests of how well an agent builds screens with the library |

## Running it

You need Node.js (LTS), Xcode with the iOS Simulator and, for Android, Android Studio with an emulator. Claude Code
can check the computer for you: *"Check that this computer is ready"*.

| Command | Does |
|---|---|
| `npm install` | Installs everything |
| `npm run ios` / `npm run android` | Builds the app and opens it on the simulator or emulator |
| `npm run storybook` | The component catalog, in the same app |
| `npm run check` | Every check; GitHub runs it on every pull request |

## Built with

React Native and Expo (Expo Router), Uniwind (Tailwind CSS for React Native), React Native Reusables restyled to the
Figma tokens, Lucide icons, the Geist font. The sample app uses TanStack Query and Form, Zustand and FlashList.
