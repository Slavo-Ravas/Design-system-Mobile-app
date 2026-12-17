# Tokens: variables and styles

Bind everything to variables and styles. Never type a hex value or a loose number.

## Variable collections
| Collection | Modes | Use |
| --- | --- | --- |
| `3. Mode` | Light, Dark | **The colours to use**: `base/*`, plus `alpha/*` and `custom/*` used inside components. |
| `1. TailwindCSS` | Default | Spacing (`spacing/*`), radius (`border-radius/*`), border width, opacity, and the raw palette. Bind gaps and paddings here. **Never** bind its raw colours in a screen. |
| `2. Theme` | Default | Fonts, text sizes, radius and values behind `3. Mode`. Use them through text styles and components, not directly. |
| `4. Custom` | Mobile | Heading sizes (`custom/heading-*` text styles). |

## Colours (`3. Mode` → `base/*`)
| Role | Variable | Use for |
| --- | --- | --- |
| Screen | `base/background` + `base/foreground` | screen, bars, bottom sheet; default text and icons |
| Raised surface | `base/card` + `base/card-foreground` | Card, Carousel slides |
| Floating | `base/popover` + `base/popover-foreground` | toasts, chart tooltips |
| Primary | `base/primary` + `base/primary-foreground` | the one main action; checked, active and focused states |
| Secondary | `base/secondary` + `base/secondary-foreground` | secondary Button and Badge |
| Muted | `base/muted` + `base/muted-foreground` | quiet areas; supporting text: descriptions, help text, placeholders, dates |
| Accent | `base/accent` + `base/accent-foreground` | pressed or picked rows, chips, days |
| Destructive | `base/destructive` | errors and destructive actions |
| Status | `base/success`, `base/warning`, `base/info` (+ `-foreground`) | Badges and Alerts only |
| Lines | `base/border` (dividers, cards, bars), `base/input` (form controls) | |
| Charts | `base/chart-1` … `base/chart-5` | chart series only, in this order |

- Pair every surface with its `-foreground` colour.
- White text on success, warning and info has low contrast (accepted). Never put small essential text on them.
- `base/sidebar*` exists in the file but mobile apps have no sidebar. Do not use it.

## Text styles
Use the library's `Typography` components (H1–H4, P, Lead, Large, Small, Muted) for headings and body text, or
these styles:
| Use | Style |
| --- | --- |
| Default interface text: labels, buttons, rows, help | `text-sm/leading-normal/normal` or `/medium` |
| Reading text, card titles | `text-base/leading-normal/normal` or `/semibold` |
| Badges, captions, tab labels | `text-xs/leading-normal/medium` |
| Section heading | Typography / Large (`text-lg/leading-normal/semibold`) |
| Big value of a screen | Typography / H2 (`text-3xl`) |
Geist only, weights Regular, Medium, SemiBold, Bold. Do not use thin, light, extrabold, black or italic styles.
Text sizes 5xl and larger are too big for phones.

## Spacing (`spacing/*`)
4 (`spacing/1`) text that belongs together · 8 (`spacing/2`) controls side by side · 12 (`spacing/3`) heading and its
group · 16 (`spacing/4`) screen sides and top · 24 (`spacing/6`) blocks of a screen and form fields ·
32 (`spacing/8`) around a centred block and the bottom of the content.

## Radius (`border-radius/*`)
`rounded-md` (8) controls · `rounded-lg` (10) boxed rows, tabs · `rounded-xl` (14) cards · `rounded-2xl` (16) alerts
and the top of a Bottom Sheet · `rounded-full` avatars, chips, Floating Button. Components already have theirs.

## Effects
`shadow/xs` form controls · `shadow/sm` Card · `shadow/lg` Floating Button. Focus rings: `focus/default`,
`focus/destructive`. Do not use blur or backdrop-blur effects in screens.
