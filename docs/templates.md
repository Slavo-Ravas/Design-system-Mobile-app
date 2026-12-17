# Screen templates — checklist

Templates define the visual direction and the **design rules** of apps built with `@vacuumlabs/mobile-ui`. They are
designed in Figma, coded in the app, and then the design rules are derived from both (`docs/design-rules/`, the
`design-rules` skill). New screens follow the rules and copy the templates' code.

**Base template:** the 6 templates below are designed (Figma page `Templates`, `22883:2`, a section `<N>. <Name>` per
template with its state frames and a dark copy of Default), coded as the sample app's screens, and their rules are `docs/design-rules/default.md`
(recipes R-01…R-06). Not drawn yet: Sign-in Signing in; List Empty – no results; Detail Not found and Error;
Form Filled, Sending and Success; Settings Saved and Confirmation. Their rules were decided without them.

**A project** starts with the base's templates and default rules, then repeats the process with its own templates.

| # | Template | Code | Base status |
| --- | --- | --- | --- |
| 1 | Sign-in | `apps/mobile/src/app/sign-in.tsx` | ☑ designed · ☑ coded · ☑ rules (default) |
| 2 | Overview | `apps/mobile/src/app/(tabs)/index.tsx` | ☑ designed · ☑ coded · ☑ rules (default) |
| 3 | List | `apps/mobile/src/app/(tabs)/expenses.tsx` | ☑ designed · ☑ coded · ☑ rules (default) |
| 4 | Detail | `apps/mobile/src/app/expense/[id].tsx` | ☑ designed · ☑ coded · ☑ rules (default) |
| 5 | Form | `apps/mobile/src/app/expense/new.tsx` | ☑ designed · ☑ coded · ☑ rules (default) |
| 6 | Settings | `apps/mobile/src/app/(tabs)/settings.tsx` | ☑ designed · ☑ coded · ☑ rules (default) |

## Process

1. **Set the theme** (`NEW_PROJECT_GUIDE.md` step 2): brand values in the variables, then sync to code.
2. **Design the templates in Figma**, on the page `Templates` in the project's Figma file (`project.config.json`),
   by the checklist below.
3. **Code the templates.** The `figma-to-prototype` skill changes the template screens of the app to match, with
   every state, only from the library. Coding shows what the frames don't decide (states, keyboard, large text).
4. **Derive the design rules.** The `design-rules` skill checks the templates can be read, derives the rules from the
   frames and the code, asks the designer about the rest and writes `docs/design-rules/project.md`. On approval,
   `project.config.json` → `designRules.source` becomes `project`.
5. **Use them.** Prototypes follow the rules and copy the templates' code; every design coming from Figma is checked
   against the rules. When templates change, run steps 3–4 again for what changed.

## Rules for every template (so rules can be read from Figma)

- [ ] Built only from **instances** of library components. No detached copies, no hand-drawn controls. If something
      is missing, mark it with a note. It becomes a library task.
- [ ] Every frame uses **auto layout** with gaps and paddings bound to `spacing/*` variables. No absolute positioning,
      no loose numbers.
- [ ] Colours, radius and text only from variables and styles. No raw hex values.
- [ ] **Frame:** 375 × 812 with the `iOS Status-bar` instance on top, `Nav Bar` (Top Bar) and, on main sections,
      `Bottom Navigation`. Add a taller frame when the content scrolls.
- [ ] **Light and dark**: a copy of the Default frame with the `3. Mode` mode switched to Dark. Don't duplicate colours.
- [ ] **Realistic content** (names, amounts, dates, statuses). No Lorem ipsum. Include a long name and an empty
      optional value.
- [ ] **States** listed below for each template, as separate frames next to the default one, named exactly as listed
      (the design-rules skill looks for them by name).
- [ ] Naming: one section per template, `<N>. <Name>` (`3. List`); frames `<Name> / <State>` (`List / Empty`), the dark
      copy `<Name> / Default / Dark`.
- [ ] Short **annotations** for what isn't visible: what stays in place while scrolling, the keyboard for each field,
      what a gesture does.

## Shared decisions (answer once, on the first template)

- [ ] Main sections in `Bottom Navigation` (3–5) and what is reached from them.
- [ ] Top bar: title size, Back, which actions sit on the right.
- [ ] Screen padding and the gap between blocks.
- [ ] Where the main action is: the fixed button at the bottom, or a floating button on lists.
- [ ] Where toasts appear; what an open sheet looks like.

## 1. Sign-in
- [ ] Fields, the password's show button, forgotten password, sign-up link.
- [ ] States: **Default**, **Error** (after pressing the button), **Signing in** (loading).

## 2. Overview
- [ ] The key numbers: how many cards, what a card contains.
- [ ] Charts: which types (bar, line, area, pie, radar, radial are in code), legend.
- [ ] Recent items: how many rows before "See all".
- [ ] States: **Default**, **Loading** (skeleton), **Empty** (new account), **Error**.

## 3. List
- [ ] Search and filters above the list; what stays in place while scrolling.
- [ ] Row: picture or icon, title, description, amount, status badge; what a tap opens.
- [ ] The main action: floating button or in the top bar.
- [ ] Refresh by pulling down; loading more while scrolling.
- [ ] States: **Default**, **Loading**, **Empty** (first use), **Empty – no results** (after a search or filter), **Error**.

## 4. Detail
- [ ] Header: the big value, status badge, the facts and how they are grouped.
- [ ] Actions: the main one at the bottom, secondary ones behind "…" in the top bar (K-02).
- [ ] Destructive action: where it is, and undo or confirmation (B-05).
- [ ] States: **Default**, **Loading**, **Not found**, **Error**, **Sheet open** if there is one.

## 5. Form
- [ ] Field types used: text, amount, select, date, time, text area, switch.
- [ ] Marking optional fields; the keyboard for each field.
- [ ] Long form: one screen, sections or steps.
- [ ] States: **Default** (empty), **Filled**, **Error** (after pressing the button), **Sending**, **Success** (toast).

## 6. Settings
- [ ] Account at the top; groups of switches with descriptions.
- [ ] Two kinds of changes: **instant** (Switch) vs **a form with Save**. When to use which.
- [ ] Sign out and deleting the account: look and confirmation.
- [ ] States: **Default**, **Saved** (toast), **Confirmation**.
