# VL Mobile Kit

A design system for iOS and Android apps: the React Native component library `@vacuumlabs/mobile-ui`, linked
component by component to the Figma file **Mobile App Library**, and a sample app built only from it (a tracker of
company expenses). It is a template: each client project gets a copy of the repository and of the Figma file, and the
link between them stays.

**Designers and PMs, start here:** [NEW_PROJECT_GUIDE.md](NEW_PROJECT_GUIDE.md). You say what you want to Claude Code
in plain words and it does the technical work. **Agents:** [CLAUDE.md](CLAUDE.md).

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
