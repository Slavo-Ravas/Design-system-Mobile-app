# Figma changes log

Changes made by Claude to **Mobile App Library** (`9mpQpAPVTVY6FsxGdLL8Yu`) through the Figma connection, each
with an explicit yes from the owner. Every entry lists before → after, so any change can be reversed. Before each
batch a named version is saved: File → Show version history.

## 2026-12-17 — AI readiness, phase 3

Restore point: version **Before AI readiness phase 3**. Result: version **AI readiness phase 3: lowercase variants,
descriptions, spec links**.

### Variant values (572 variants in 52 component sets)
Rule for every variant value: lowercase, spaces, slashes and colons → `-`, parentheses dropped, `Yes/No`, `On/Off`,
`True/False` → `true/false`. Property *names* did not change. Instances keep their chosen value, Figma renames it with
the variant. Not changed: the names in the icon sets (`Name` of Flag, Payment Method Icon, Social Media Icon and
`Symbol` of Crypto Icon), because they are names, not states.

In the same change the code was updated: the Code Connect templates (`*.figma.ts`), the Figma lists in the specs and
`docs/figma-components.json`. `npm run check:specs` now fails when a template reads a property or value that is not in
Figma.

| Component set | Before → after |
|---|---|
| Typography / H1 (`468:5645`) | **Breakpoint**: `Desktop` → `desktop`, `Mobile` → `mobile` |
| Divider (`118:2690`) | **Orientation**: `Horizontal` → `horizontal`, `Vertical` → `vertical` |
| Toggle (`124:27`) | **Variant**: `Default` → `default`, `Outline` → `outline`; **Size**: `Default` → `default`; **State**: `Default` → `default`, `Pressed` → `pressed`, `Disabled` → `disabled` |
| Badge Number (`17100:10130`) | **Variant**: `Default` → `default`, `Secondary` → `secondary`, `Outline` → `outline`, `Red (Error)` → `red-error`, `Green (Success)` → `green-success`, `Orange (Pending)` → `orange-pending`, `Verified` → `verified`, `Blue (Info)` → `blue-info` |
| Avatar (`17100:29935`) | **Type**: `Image` → `image`, `Fallback` → `fallback` |
| Calendar / Basic (`17179:197284`) | **Type**: `Month and Year Selector` → `month-and-year-selector`, `Basic` → `basic`, `Range Calendar` → `range-calendar`, `Range Calendar - 3 columns` → `range-calendar-3-columns`, `Persian` → `persian`; **Mobile**: `No` → `false`, `Yes` → `true` |
| Slider (`17382:13106`) | **Range**: `No` → `false`, `Yes` → `true` |
| With time presets / Item (`18399:35018`) | **State**: `Default` → `default`, `Hover` → `hover`, `Selected` → `selected` |
| Textarea (`183:74`) | **State**: `Default` → `default`, `Filled` → `filled`, `Active` → `active`, `Disabled` → `disabled`, `Error` → `error` |
| Time Picker (`18415:7484`) | **State**: `Default` → `default`, `Hover` → `hover`, `Focus` → `focus`, `Disabled` → `disabled` |
| Sonner (`18482:48401`) | **State**: `Default` → `default`, `Focus` → `focus` |
| Item (`18672:198607`) | **Variant**: `Default` → `default`, `Outline` → `outline`, `Muted` → `muted`; **Size**: `Default` → `default`, `Small` → `small` |
| ButtonGroup (`18672:224279`) | **Orientation**: `Horizontal` → `horizontal`, `Vertical` → `vertical`; **Variant**: `Outline` → `outline`, `Default` → `default`, `Secondary` → `secondary` |
| Input (`18672:226415`) | **State**: `Default` → `default`, `Active` → `active`, `Filled` → `filled`, `Disabled` → `disabled`, `Error` → `error` |
| Item / Media (`18672:6043`) | **Variant**: `Icon` → `icon`, `Image` → `image`, `Icon (Simple)` → `icon-simple`, `AvatarGroup` → `avatargroup`, `Avatar` → `avatar` |
| Field (`18684:15220`) | **Data Invalid**: `False` → `false`, `True` → `true` |
| ButtonGroup + Input (`18707:209306`) | **ButtonGroup Placement**: `Both` → `both`, `Start` → `start`, `End` → `end` |
| Toggle Group (`18707:214048`) | **Width**: `Hug` → `hug`, `Fill` → `fill` |
| Floating Button (`20937:20966`) | **State**: `Default` → `default`, `Pressed` → `pressed`, `Disabled` → `disabled`; **Variant**: `with label` → `with-label` |
| Nav Bar (`20939:43855`) | **Variant**: `Default` → `default`, `Custom` → `custom` |
| InputGroup - Textarea (`20956:23511`) | **Type**: `Textarea` → `textarea`; **State**: `Default` → `default`, `Active` → `active`, `Filled` → `filled`, `Disabled` → `disabled`, `Error` → `error` |
| SearchInput (`20964:10806`) | **State**: `Default` → `default`, `Active` → `active`, `Filled` → `filled`, `Disabled` → `disabled` |
| Search Bar (`20964:9862`) | **Variant**: `Action link` → `action-link`, `Back button` → `back-button` |
| Search Top Bar (`20964:9890`) | **Scroll**: `False` → `false`, `True` → `true` |
| Input / Addon Button (`20975:15092`) | **Variant**: `Secondary` → `secondary`, `Outline` → `outline`, `Ghost` → `ghost`; **State**: `Default` → `default`, `Pressed` → `pressed`, `Disabled` → `disabled` |
| Action item (`20981:20594`) | **State**: `Enabled` → `enabled`, `Pressed` → `pressed`, `Disabled` → `disabled` |
| Input - Complex (`20987:1172`) | **Variant**: `Default` → `default`, `Active` → `active`, `Filled` → `filled`, `Disabled` → `disabled`, `Disabled (Filled)` → `disabled-filled`, `Error` → `error` |
| Tabs (`21033:11758`) | **Style**: `Default` → `default`, `Underlined` → `underlined` |
| Chip (`21034:1080`) | **Variant**: `Primary` → `primary`, `Secondary` → `secondary`; **Selected**: `False` → `false`, `True` → `true` |
| Carousel (`241:1368`) | **Orientation**: `Horizontal` → `horizontal`, `Vertical` → `vertical` |
| Bottom sheet (`244:2831`) | **Variant**: `Default` → `default`, `Full Screen` → `full-screen`, `Expandable Default` → `expandable-default`, `Expandable Expanded` → `expandable-expanded` |
| Alert (`26:160`) | **Variant**: `Default` → `default`, `Success` → `success`, `Warning` → `warning`, `Error` → `error`, `Info` → `info` |
| Badge (`26:169`) | **Variant**: `Default` → `default`, `Secondary` → `secondary`, `Outline` → `outline`, `Verified` → `verified`, `Green (Success)` → `green-success`, `Orange (Pending)` → `orange-pending`, `Red (Error)` → `red-error`, `Blue (Info)` → `blue-info` |
| Aspect Ratio (`28:1540`) | **Ratio**: `1:1` → `1-1`, `4:3` → `4-3`, `3:4` → `3-4`, `5:4` → `5-4`, `4:5` → `4-5`, `3:2` → `3-2`, `2:3` → `2-3`, `16:10` → `16-10`, `10:16` → `10-16`, `16:9` → `16-9`, `9:16` → `9-16`, `2:1` → `2-1`, `1:2` → `1-2`, `1.618:1` → `1.618-1`, `1:1.618` → `1-1.618`, `21:9` → `21-9`, `9:21` → `9-21` |
| Skeleton (`295:462`) | **Variant**: `Default` → `default`, `Card` → `card`, `Text` → `text` |
| Date Picker (`334:4051`) | **State**: `Default` → `default`, `Active` → `active`, `Disabled` → `disabled`, `Pressed` → `pressed`; **Type**: `Icon Left` → `icon-left`, `Icon Right` → `icon-right` |
| Select (`345:11530`) | **State**: `Default` → `default`, `Active` → `active`, `Filled` → `filled`, `Filled (Active)` → `filled-active`, `Disabled` → `disabled` |
| Button (`37:931`) | **Size**: `Large` → `large`, `Medium` → `medium`, `Small` → `small`; **Variant**: `Default` → `default`, `Secondary` → `secondary`, `Destructive` → `destructive`, `Outline` → `outline`, `Ghost` → `ghost`, `Link` → `link`; **Version**: `Text button` → `text-button`, `Ico button` → `ico-button`; **State**: `Default` → `default`, `Pressed` → `pressed`, `Disabled` → `disabled`, `Loading` → `loading` |
| Combobox (`430:4114`) | **Type**: `Default` → `default`, `With Group Label` → `with-group-label`; **State**: `Default` → `default`, `Hover` → `hover`, `Focus` → `focus`, `Disabled` → `disabled`, `Pressed` → `pressed` |
| Store Badge (`43:27724`) | **Store**: `Google Play` → `google-play`, `App Store` → `app-store`, `Galaxy Store` → `galaxy-store`, `AppGallery` → `appgallery`, `F-Droid` → `f-droid`, `Microsoft` → `microsoft`, `Amazon Appstore` → `amazon-appstore`, `One Store` → `one-store`, `Chromebook` → `chromebook`; **Style**: `Black` → `black`, `Outline` → `outline` |
| Social Media Icon (`43:397`) | **Colors**: `Neutral` → `neutral`, `Original` → `original` |
| Chart / Bar Chart (`449:7503`) | **Type**: `Basic` → `basic`, `Multiple` → `multiple`, `Label` → `label`, `Stacked` → `stacked`, `Negative` → `negative`, `Active` → `active`, `Horizontal` → `horizontal`, `Custom Label` → `custom-label`, `Mixed` → `mixed` |
| Checkbox (`46:112`) | **Checked**: `No` → `false`, `Yes` → `true`; **State**: `Default` → `default`, `Disabled` → `disabled`, `Pressed` → `pressed`; **Box**: `False` → `false`, `True` → `true`; **Checkbox**: `Left` → `left`, `Right` → `right` |
| Chart / Area Chart (`517:111675`) | **Type**: `Basic` → `basic`, `Linear` → `linear`, `Step` → `step`, `Stacked` → `stacked`, `Stacked Expanded` → `stacked-expanded`; **Gradient**: `No` → `false`, `Yes` → `true` |
| Chart / Line Chart (`520:6888`) | **Type**: `Basic` → `basic`, `Linear` → `linear`, `Step` → `step`, `Multiple` → `multiple`, `Dots` → `dots`, `Dots Colors` → `dots-colors`, `Label` → `label` |
| Chart / Pie Chart / Full (`523:7181`) | **Type**: `Basic` → `basic`, `Label` → `label` |
| Chart / Pie Chart / Donut (`523:7880`) | **Type**: `Stacked` → `stacked`, `Active` → `active`, `Basic` → `basic` |
| Chart / Radar Chart (`524:3257`) | **Type**: `Basic` → `basic`, `Dots` → `dots`, `Multiple` → `multiple`, `Lines Only` → `lines-only`, `Grid Custom` → `grid-custom`, `Grid Filled` → `grid-filled`, `Grid Circle` → `grid-circle`, `No lines` → `no-lines`, `Grid Circle Filled` → `grid-circle-filled` |
| Chart / Radial Chart (`533:6153`) | **Type**: `Basic` → `basic`, `Grid` → `grid`, `Label` → `label`, `Text` → `text`, `Shape` → `shape`, `Stacked` → `stacked` |
| Switch (`60:450`) | **Active**: `Off` → `false`, `On` → `true`; **Type**: `Default` → `default`, `Box` → `box`; **Toggle**: `Left` → `left`, `Right` → `right` |
| RadioButton (`65:326`) | **Active**: `Off` → `false`, `On` → `true`; **Box**: `False` → `false`, `True` → `true`; **Control**: `Left` → `left`, `Right` → `right` |
| InputOTP (`81:141`) | **Variant**: `Digits Only` → `digits-only`, `With Separator` → `with-separator`, `Simple` → `simple`, `With Spacing` → `with-spacing` |

### Descriptions and documentation links (87 components)
Each library component, and each part that has a Code Connect template, got a description generated from its spec by
`packages/mobile-ui/scripts/figma-docs.mjs`; the text is in `packages/mobile-ui/docs/figma-descriptions.json`.
The documentation link of each points to the spec on GitHub (`…/blob/main/packages/mobile-ui/src/components/<name>/README.md`,
the icon sets to `src/icon-sets/README.md`). The repository is private, so the link opens only for people with access.

Before: of the 78 library components only Aspect Ratio (`28:1540`) had a description, `Image with aspect ratio`. The old
text of the nine typography components was not read first; the restore point has it. Their documentation links were
empty, or pointed to ui.shadcn.com (Accordion, Aspect Ratio, ButtonGroup, Card, Carousel, the charts and Charts / Tooltip,
Combobox, Date Picker, Time Picker, Empty, Item, ItemGroup, Pagination, Progress, Skeleton, Textarea, Toggle and the
typography components).

### Other ui.shadcn.com links removed
Every remaining documentation link to ui.shadcn.com in the file was removed. Typography / Rich Text (`468:5324`) and
Typography / Table (`468:6608`) now point to the Text spec, Carousel / Basic (`239:1300`) to the Carousel spec. On single
variants of these sets the link was emptied: Alert, Avatar, Badge, Badge Number, Button, Floating Button, Calendar,
With time presets / Item, Field, InputGroup - Textarea, Input / Addon Button, Input, Input - Complex, InputOTP, the
pagination items, Progress, Radio Group, SearchInput, Skeleton, Slider, Textarea, the button set `17375:198042`, Sonner,
Toggle and Toggle Group. Each pointed to a ui.shadcn.com page (button, input, badge and so on); the restore point keeps them. The set itself carries the link to the spec.
After the change no component in the file mentions shadcn.

### Code Connect for Text
The nine typography components (H1, H2, H3, H4, P, Lead, Large, Small, Muted) got templates in
`packages/mobile-ui/src/components/text/`, so they show `<Text variant="…">` in Dev Mode.

### Published
The owner published Code Connect (82 templates, checked in Dev Mode on Button and Typography / H2) and the library.

### Left as it was
- Sets outside the library list still have capitalised values, such as the pagination items (`Variant=Previous`,
  `State=Default`) and `17375:198042` (`Type=Default/Secondary`). They are not in `docs/figma-components.json`.
- `Version=ico-button` of Button keeps the typo of the original (`Ico button`). Renaming it to `icon` is in `FIGMA-FIXES.md`.

## 2026-12-17 · Phase 4: Templates page
Restore point "Before AI readiness phase 4 (Templates page)" (version 2433886073727573740), result "AI readiness phase 4:
Templates page" (version 2433880666930924094).

Before: no page `Templates`. After: a new page `Templates` (`22883:2`) right after `Intro`, with six sections, one per
recipe in `docs/screen-recipes.md`. Nothing else in the file changed.

| Section | Frames |
| --- | --- |
| 1. Sign-in | Default, Error, Default / Dark |
| 2. Overview | Default, Loading, Empty, Error, Default / Dark |
| 3. List | Default, Loading, Empty, Error, Default / Dark |
| 4. Detail | Default, Rejected, Loading, Default / Dark |
| 5. Form | Default, Error, Default / Dark |
| 6. Settings | Default, Default / Dark |

- 22 frames of 375 × 812, 344 library instances. Checked after writing: no drawn shapes or text outside instances, and
  every frame fill is bound to a `3. Mode` variable. Gaps and paddings are bound to `spacing/*`.
- A dark copy only switches the `3. Mode` mode to Dark and uses the dark `iOS Status-bar` variant.
- Compositions, named so in the layer name: the expense row (`Item` + amount + `Badge`, as `ExpenseRow` in the app),
  the facts of Detail (three `Item`s and `Divider`s, because hiding the extra rows of an `ItemGroup` instance failed),
  and the switches of Settings (`Switch`es in a column instead of `Switch Group`).
- The chart card of Overview hides the documentation header ("Chart / View docs") of `_Chart / Card`.
- Inputs are 36 high here as in the library; the code draws them 48 (`FIGMA-FIXES.md`).

## 2026-12-17 · Spec versions in the component descriptions (AI readiness report fixes)

File: Mobile App Library (`9mpQpAPVTVY6FsxGdLL8Yu`). Saved version first: "Before: spec versions after the AI
readiness report fixes" (`2433959483325224198`).

| | Before | After |
|---|---|---|
| Last line of 82 component descriptions | `Full spec (v1)` (71), `Full spec (v2)` (11) | `Full spec (v2)`, `Full spec (v3)` for Text and DatePicker |
| Documentation links | unchanged | unchanged |
| Icon sets (5 nodes) | unchanged | unchanged |

- Only the version line changed; the rest of each description already matched the specs. Each node was written only
  when the result matched the hash of `docs/figma-descriptions.json`.
- Read back: all 87 descriptions and links match the specs, none missing.

## 2026-12-17 · Spec versions in the component descriptions (AI readiness round 2)

File: Mobile App Library (`9mpQpAPVTVY6FsxGdLL8Yu`). Saved version first: "Before: spec versions after AI readiness
round 2" (`2433988714863365723`).

| | Before | After |
|---|---|---|
| Last line of 82 component descriptions | `Full spec (v2)` (71), `Full spec (v3)` (11) | `Full spec (v3)`, `Full spec (v4)` for Text and DatePicker |
| Documentation links, icon sets (5 nodes) | unchanged | unchanged |

- Only the version line changed. Each node was written only when the result matched the hash of
  `docs/figma-descriptions.json`.
- Read back: all 87 descriptions match the specs, every node has its documentation link, none missing.

## 2026-12-18 · Documentation links point at the renamed repo

The GitHub repo was renamed from `Slavo-Ravas/Design-system-Mobile-app-Vacuumlabs` to
`Slavo-Ravas/Design-system-Mobile-app` (branch `rename-repo`). File: Mobile App Library (`9mpQpAPVTVY6FsxGdLL8Yu`).
Saved version first: "Before: documentation links to renamed repo" (`2433992142240396531`).

| | Before | After |
|---|---|---|
| Documentation links (87 nodes) | `https://github.com/Slavo-Ravas/Design-system-Mobile-app-Vacuumlabs/blob/main/packages/mobile-ui/…/README.md` | `https://github.com/Slavo-Ravas/Design-system-Mobile-app/blob/main/packages/mobile-ui/…/README.md` |
| Descriptions | unchanged | unchanged |

- Written with `node scripts/figma-docs.mjs script`: 87 links set, no description differs from the specs, none missing.
- Read back: all 87 nodes link to the new repo, none to the old one. A human still has to publish the library.
