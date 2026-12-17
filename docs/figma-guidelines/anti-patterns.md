# Anti-patterns

Each scenario: what to do, what not to do, and why.

## Drawing a control instead of using the component
- **Do:** insert an instance of Button, Input, Top Bar, Item… and set its properties.
- **Don't:** build a button from a rectangle and text, or detach an instance to change it.
- **Why:** a drawn control has no states, no dark mode and no code twin, so developers rebuild it by guess.

## Raw colours
- **Do:** bind fills and strokes to `3. Mode` variables (`base/primary`, `base/muted-foreground`…).
- **Don't:** type hex values or use the raw palette of `1. TailwindCSS` in a screen.
- **Why:** only `3. Mode` switches between Light and Dark, and it maps 1:1 to code tokens.

## A desktop pattern on a phone
- **Do:** Bottom Navigation for sections, Bottom Sheet for choices, Select for 5–15 options, one Button at the bottom.
- **Don't:** a sidebar, a dialog in the middle of the screen, a dropdown menu, hover states, a data table with many columns.
- **Why:** they do not exist in the code library or do not work with a thumb. Table, Pagination, Combobox and Button
  Group exist but are web patterns; prefer a list, loading while scrolling, Select or one Button.

## More than one main action
- **Do:** one primary Button (or one Floating Button) per screen; the rest outline, ghost or link.
- **Don't:** "Save", "Send" and "Share" all as primary.
- **Why:** the primary action tells people the next step; several make the screen unreadable.

## A main action in the wrong place
- **Do:** the main Button of a form at the bottom, full width, above the keyboard.
- **Don't:** a "Save" text action in the Top Bar as the only way to send a long form, or the Button in the middle of the content.
- **Why:** the bottom is reachable with a thumb and stays visible above the keyboard.

## Placeholder as label
- **Do:** a Field with a visible label; the placeholder shows an example.
- **Don't:** an Input with only "Email" as placeholder.
- **Why:** the placeholder disappears when typing and is not read reliably by screen readers.

## Disabled submit button
- **Do:** keep the submit Button enabled; show errors under the fields after it is pressed.
- **Don't:** a greyed-out Button until everything is filled in.
- **Why:** a disabled button does not say what is missing.

## Colour as the only signal
- **Do:** a Badge with a word ("Approved", "Rejected"), an Alert with a title.
- **Don't:** a green or red dot alone, or coloured text without words.
- **Why:** colour blind people and screen readers miss it.

## Tiny touch targets
- **Do:** keep controls at their library size; a row is tappable as a whole (Action Item).
- **Don't:** scale down icons and buttons, or put two small buttons next to each other in a row.
- **Why:** touch areas under 48 × 48 cause mistakes.

## Only the happy path
- **Do:** Loading, Empty, Error and worst-case frames for every data screen.
- **Don't:** one perfect frame with short names and round numbers.
- **Why:** developers then invent those states, each differently.

## Fixed heights and cut text
- **Do:** auto layout with hug height; text wraps to two lines.
- **Don't:** fixed height rows or truncated titles to keep the layout tidy.
- **Why:** people with large system text would lose content.

## Confirming everything
- **Do:** act at once and offer Undo in a toast; ask first only when it cannot be undone.
- **Don't:** an "Are you sure?" step for every action, or a drawn dialog.
- **Why:** questions slow people down; the system dialog is drawn by the phone, not by us.
