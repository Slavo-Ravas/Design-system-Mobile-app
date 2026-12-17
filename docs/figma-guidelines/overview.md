# Mobile App Library: overview

Mobile App Library is the design system for Vacuumlabs iOS and Android apps. Every component has a coded React Native
twin in the package `@vacuumlabs/mobile-ui`, with the same name and the same property values (lowercase, `true`/`false`).
Screens designed with this library can be built 1:1 in code.

## Guideline files
Read them in this order:
1. **overview.md**: this file. Principles for every screen.
2. **components.md**: every component, when to use it, what to use instead, its properties and rules.
3. **behavior.md**: tables for choosing components, and rules for forms, loading, empty and error states, destructive actions and copy.
4. **tokens.md**: which variables and styles to use for colour, text, spacing, radius and shadow.
5. **layout.md**: frame, bars, spacing and the six screen recipes.
6. **anti-patterns.md**: common mistakes as scenarios (do, don't, why).

## Principles
- **Instances only.** Build every screen from instances of library components. Never draw a button, field, bar or row
  from frames, rectangles and text. If nothing fits, compose existing components and add a note saying which part is
  a composition, so it can be proposed as a new component.
- **Use component properties.** Change variants, booleans, text and instance swaps. Do not detach instances and do not
  override fills, strokes, radius or padding.
- **Variables and styles only.** Colours from `3. Mode` (`base/*`). Text with text styles
  (`text-sm/leading-normal/medium`…). Shadows with effect styles. Spacing and radius bound to variables. No raw hex
  values and no loose numbers.
- **Auto layout everywhere.** Every frame uses auto layout with gaps and paddings bound to `spacing/*`. Absolute
  position only for the Floating Button, badges and overlays.
- **Light and dark.** Every screen works in both. Switch the `3. Mode` mode (Light / Dark) on the top frame; never
  duplicate a screen with other colours. Light is the default of the app.
- **One look, two platforms.** iOS and Android look the same. Only system parts differ (back gesture, keyboard,
  system dialogs, date pickers); do not draw them, note them.
- **All states.** Every list, form and data screen also gets loading, empty and error frames (see behavior.md).
- **Touch.** Every control has a touch area of at least 48 × 48. Do not shrink controls below their Figma size.
- **Realistic content.** Real-looking names, amounts and dates. No "Lorem ipsum", no "Item 1". Include one long name
  and one empty optional value.
- **English, sentence case** ("New expense"), unless the request asks for another language.

## File structure
- Each component has its own page (`🔴 Button`, `🔴 Top Bar`…). Pages **🔴 Icons** (Lucide icons), **🔴 Assets**
  (flags, payment, crypto and brand marks, store badges) and **🔴 Typography** hold the building blocks.
- Page **Templates** has the six screen recipes in light and dark. Copy their structure for a new screen.
- **🔴 Native Components** shows system parts (keyboard, status bar, system dialogs) for context only.
- Components on `Utility Components` and names starting with `_` or `.` are building parts. Do not insert them in a screen.

## Source of truth
Figma decides how things look; the code decides how they behave. Each component description ends with a link to its
full spec, with anatomy, accessibility and code examples.
