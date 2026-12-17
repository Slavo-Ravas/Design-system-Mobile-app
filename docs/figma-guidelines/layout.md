# Layout and design rules

Condensed from the design rules in the code repository (`docs/design-rules/default.md`, rule IDs in brackets).
When a request asks for something else, follow the request and name the rule it breaks.

## Principles
- The UI stays neutral; colour only for meaning (main action, errors, status) and data. [P-01]
- At most one primary Button or one Floating Button per screen. [P-02]
- Hierarchy by text size, weight and muted colour, never hue. [P-03]
- Every list, form and data screen has Loading, Empty, Error and worst-case frames in the same layout. [P-04]
- Library components only; if one is missing, say so. [P-07]

## Frames [L-01]
- Phone frame 375 × 812. It must also work at 320 wide and on large phones: rows fill the width.
- Name frames `<Screen> / <State>`, for example `List / Empty`. A dark copy only switches the `3. Mode` mode to Dark and adds ` / Dark` to the name; nothing is recoloured by hand.
- The top frame has auto layout, vertical, `base/background` fill.

## Bars
- **Top Bar** first on every screen except sign-in. A main section: title and up to two icon actions. A screen opened
  from another: Back on the left. [L-02]
- **Bottom Navigation** last on main section screens, 3–5 items with icon and one-word label. Screens opened from a
  section have no Bottom Navigation. [L-03]
- Both bars include the status bar and home indicator space. Nothing else may touch those areas. [L-08]

## Content [L-04, S-01]
- Content sits between the bars: 16 sides, 16 top, 32 bottom, 24 between blocks.
- Rows (Item Group, Action Item Group, a list with Dividers) run edge to edge; rows have their own padding.
- Section heading Typography / Large, 12 above its group; with a "See all" link on the right, 8. [S-03]
- Rows are divided by Divider or grouped, never spaced apart. [S-02]

## Bottom of the screen
- Form or detail: the main Button in a footer under the content: 16 sides, 8 above, 34 below on a phone with a home
  indicator. [L-05]
- List with "add": Floating Button 16 from the right and the bottom (above Bottom Navigation). [L-06]

## Above a list [L-07]
- Search Input (16 sides), then a horizontal row of Chips (8 apart). 8 above, 12 between, 12 below. They stay in place.

## Type [T-01…T-05]
- Screen title in the Top Bar. Big value of the screen: Typography / H2 with a status Badge under it.
- Body 14, reading 16, captions and badges 12. Supporting text muted.
- Large system text: text in bars, tabs and charts grows to 150 %, elsewhere freely, so never fix heights.

## Six screen recipes (page Templates)
| Screen | Built from |
| --- | --- |
| Sign-in | H2 title + muted sentence; Fields for email and password (show-password addon); one primary Button; centred, no bars |
| Overview | Top Bar (title + Plus); Card with H2 value; Chart Card with Bar Chart; "Latest" heading + See all; 3 Items; Bottom Navigation |
| List | Top Bar; Search Input; Chips; Items with status Badges divided by Dividers; Floating Button; Bottom Navigation |
| Detail | Top Bar with Back; H2 amount + Badge; Item Group of facts with boxed icons; note; outline Button in the footer |
| Form | Top Bar with Back; Fields: Input, Input with € addon, Select, Date Picker, Textarea (optional); primary Button in the footer |
| Settings | Top Bar; account Item (outline, Avatar); Large heading + Switch Group (switch on the right); outline Sign out; version |
