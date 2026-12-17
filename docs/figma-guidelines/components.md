# Components

Generated from the component specs in the code repository. Do not edit by hand.
Each entry: the Figma component to insert, when to use it, what to use instead, its properties and its rules.
Always insert an instance of the library component. Never draw a control from frames and text.
Choose between similar components with the tables in behavior.md.

## Actions

### Button
Figma `Button` (37:931) · code `Button` · Also called: action button, CTA, submit button, icon button

Starts an action: save, send, confirm, or move to the next step.

- **Use for:** The main action of a screen, usually at its bottom; A second action next to the main one, such as Cancel; A quiet action in a toolbar, a card or a list row.
- **Not for:** Turning a setting on or off → `Switch`; Choosing one of a few options → `RadioButton`; Moving between the main sections of the app → `BottomNavigation`; A whole row that leads somewhere → `ActionItem`; A filter above a list → `Chip`.
- **Button properties:** Button Text; Show Left Icon; Left Icon; Show Right Icon; Right Icon; Size=medium/small/large; Variant=default/secondary/ghost/link/outline/destructive; Version=text-button/ico-button; State=default/disabled/loading/pressed.
- **Rules:** MUST use `Button` for every action, never `Pressable` with `Text`. SHOULD have one `variant="default"` on a screen. The others are `outline`, `secondary` or `ghost`. MUST set `loading` while the action runs, so it cannot be sent twice. SHOULD keep the submit button of a form enabled and show the errors after it is pressed. SHOULD offer Undo in a `toast()` after deleting. If it cannot be undone, ask first with the system dialog, `Alert.alert` from React Native. MUST NOT change colors, height or rounding through `className`.

### ButtonGroup
Figma `ButtonGroup` (18672:224279), `ButtonGroup + Input` (18707:209306, code `InputButtonGroup`) · code `ButtonGroup` · Also called: joined buttons, split button, stepper, input with a button

Joins two to four short, related actions into one strip. `InputButtonGroup` joins an input with a button.

- **Use for:** A pair of opposite steps, such as minus and plus; An input with one action that uses its text, such as a discount code with "Apply" (`InputButtonGroup`).
- **Not for:** The main action of a screen → `Button`; Choosing one of a few values → `ToggleGroup`; Switching parts of a screen → `Tabs`; Unit or symbol next to an input → `Input` with an addon.
- **ButtonGroup properties:** Button 6; Button 5; Button 4; Button 3; Button 2; Button 1; Orientation=horizontal/vertical; Variant=outline/default/secondary.
- **ButtonGroup + Input properties:** ButtonGroup Placement=start/both/end.
- **Rules:** MUST NOT use it for choosing a value, because it does not say which one is chosen. SHOULD prefer one `Button`, and propose the group only when the actions are a pair.

### Chip
Figma `Chip` (21034:1080) · code `Chip` · Also called: filter, filter chip, tag filter, pill

A small filter above a list that people turn on and off.

- **Use for:** Filters above a list, such as "Unpaid" or "This month"; Suggestions people can add with one tap.
- **Not for:** A status that cannot be pressed → `Badge`; Parts of one screen → `Tabs`; An answer in a form → `RadioButton` or `Checkbox`; An action → `Button`.
- **Chip properties:** Icon:; Label:; Label; Icon; Variant=primary/secondary; Selected=false/true.
- **Rules:** MUST pass `selected` and `onSelectedChange` together, or the chip never looks turned on. SHOULD show the number of results or an `Empty` after filtering, so people see what the filter did.

### FloatingButton
Figma `Floating Button` (20937:20966) · code `FloatingButton` · Also called: FAB, floating action button, compose button, add button

The one most important action of a screen, always within reach above the content.

- **Use for:** Creating something new above a long list, such as a new message or expense.
- **Not for:** Finishing a form → `Button` at the bottom of the screen; An action about one row → `Button` in the row; A destructive action → `Button` with `variant="destructive"`; Moving between sections → `BottomNavigation`.
- **Floating Button properties:** Button Text; Show Left Icon; Left Icon; Show Right Icon; Right Icon; State=default/disabled/pressed; Variant=with-label/icon.
- **Rules:** MUST have at most one on a screen. MUST leave space under the last row of the content for it. SHOULD NOT be on a screen with a form.

### Toggle
Figma `Toggle Group` (18707:214048, code `ToggleGroup`), `Toggle` (124:27) · code `Toggle` · Also called: toggle button, formatting button, on off button, option buttons

A button that stays pressed. `ToggleGroup` joins several and keeps one or more of them on.

- **Use for:** Turning on a way of showing things, such as bold text or a grid; `ToggleGroup`: one of two to four short values that change the view at once, such as Day, Week, Month.
- **Not for:** A setting of the app → `Switch`; An answer in a form → `RadioButton` or `Checkbox`; Filters above a list → `Chip`; Parts of one screen → `Tabs`.
- **Toggle Group properties:** Toggle 1; Toggle 2; Toggle 3; Toggle 4; Toggle 5; Toggle Last; Width=hug/fill.
- **Toggle properties:** Icon; Toggle Text; Show Text; Show Icon; Variant=default/outline; Size=default/sm/lg; State=default/pressed/disabled.
- **Rules:** MUST NOT use it for settings or answers in a form. SHOULD have at most four options in a group.

## Forms

### Checkbox
Figma `Checkbox Group` (18684:28064, code `CheckboxGroup`), `Checkbox` (46:112) · code `Checkbox` · Also called: tick box, agree to terms, multiple choice, check list

An answer yes or no that is sent with a form. `CheckboxGroup` names several that belong together.

- **Use for:** Agreeing with terms; Choosing any number of a few options.
- **Not for:** A setting that applies at once → `Switch`; Exactly one of several options → `RadioButton`; Many options → `Combobox` with `multiple`.
- **Checkbox Group properties:** Checkbox 6; Checkbox 5; Checkbox 4; Checkbox 3; Checkbox 2.
- **Checkbox properties:** Description:; Show Description; Label:; Show Label; Checked=true/false; State=default/disabled/pressed; Box=false/true; Checkbox=left/right.
- **Rules:** MUST NOT have an agreement checked in advance. SHOULD show the group's question as visible text above it too.

### Combobox
Figma `Combobox` (430:4114) · code `Combobox` · Also called: searchable select, autocomplete, multi select, country picker, people picker

Choosing one or more options from a long list, with search.

- **Use for:** More than about 15 options, such as countries, cities or people; Several options from a longer list, with `multiple`.
- **Not for:** Two to four options → `RadioButton`; Five to 15 options → `Select`; A value that is not in the list → `Input`; Searching the app → `SearchBar`.
- **Combobox properties:** Avatar; Group Label; Text; Icon; Type=default/with-group-label; State=default/focus/hover/disabled/pressed.
- **Rules:** MUST NOT use it for fewer than about six options. SHOULD put the most common options first, then the rest by the alphabet.

### DatePicker
Figma `Date Picker` (334:4051), `Time Picker` (18415:7484, code `TimePicker`) · code `DatePicker` · Also called: date field, date input, date range, birthday, time field

A date or a range of dates in a form. `TimePicker` does the same for a time.

- **Use for:** A date of an expense, a birthday, a period of a report; `TimePicker`: a time people choose freely, such as a reminder.
- **Not for:** Booking, where seeing the free days helps → `Calendar`; A time from a few offered ones → `TimePresets`.
- **Date Picker properties:** State=default/active/disabled/pressed; Type=icon-left/icon-right.
- **Time Picker properties:** State=default/hover/focus/disabled.
- **Rules:** MUST set `min` or `max` when some dates make no sense, such as a future birthday. SHOULD turn on `monthAndYearSelector` for dates years away. SHOULD pass `locale` and `weekStartsOn` from the settings of the app.

### Field
Figma `Field / Separator` (18692:40391, code `FieldSeparator`), `Field` (18684:15220) · code `Field` · Also called: form field, label, helper text, error message, validation

Gives a form control its label, help and error, on screen and for screen readers. `FieldSeparator` divides a form.

- **Use for:** Around every input, select, combobox, date or time picker in a form; `FieldSeparator`: between two ways to do the same thing, such as signing in with email or with Google.
- **Not for:** Around a checkbox, radio or switch, which have their own label → `Checkbox`, `RadioButton`, `Switch`; A problem of the whole form → `Alert`.
- **Field / Separator properties:** Show Text; Text.
- **Field properties:** Input Type; Label Text; Label; Helper Text:; Description; Link; Link Text; Data Invalid=false/true.
- **Rules:** MUST put every text input, select and picker of a form in a `Field`. MUST show the error after leaving the field or sending the form, never while typing the first characters. SHOULD keep the same space between all fields of a form.

### Input
Figma `Input / Addon Button` (20975:15092, code `InputAddonButton`), `Input` (18672:226415) · code `Input` · Also called: text field, text input, email, password, number, addon, prefix, suffix

One line of text typed by a person. `InputAddonButton` is a small button inside it, `InputCheck` a mark that the value is right.

- **Use for:** Names, emails, passwords, amounts, codes of any length.
- **Not for:** Several lines → `Textarea`; A code from an SMS → `InputOTP`; Searching → `SearchInput`; A date or time → `DatePicker`, `TimePicker`; A value from a list → `Select`.
- **Input / Addon Button properties:** Button Text; Show Left Icon; Left Icon; Show Right Icon; Right Icon; Variant=secondary/ghost/outline; State=default/disabled/pressed.
- **Input properties:** Placeholder:; Addon 1; Addon 2; Addon 3; Addon 4; State=default/filled/error/active/disabled.
- **Rules:** MUST set `keyboardType`, and `autoCapitalize="none"` for emails and codes. SHOULD set `returnKeyType="next"` and move to the next field in `onSubmitEditing`. SHOULD NOT put more than one button in an input.

### InputComplex
Figma `Input - Complex` (20987:1172) · code `InputComplex` · Also called: input with inner label, floating label, outlined input, amount input

A taller input with its label inside, for a few important values.

- **Use for:** A short form where each value deserves space, such as an amount or a card number.
- **Not for:** Ordinary forms → `Field` with `Input`; Long text → `Textarea`.
- **Input - Complex properties:** Prefix; Suffix; Label:; Value:; Addon 1; Addon 2; Variant=default/active/filled/disabled/disabled-filled/error.
- **Rules:** MUST put the error in a `Field` without a `label` around it. SHOULD NOT have more than about four on a screen.

### InputOTP
Figma `InputOTP` (81:141) · code `InputOTP` · Also called: one-time code, verification code, PIN, SMS code, 2FA

A short code from an SMS, an email or an authenticator app, one box for each digit.

- **Use for:** Verifying a phone number or signing in with a code.
- **Not for:** Passwords or codes with letters → `Input`; Codes of an unknown length → `Input`.
- **InputOTP properties:** Variant=digits-only/with-spacing/simple/with-separator.
- **Rules:** MUST offer "Send again" near it. SHOULD keep the wrong code and show `errorText`, so people can correct one digit.

### RadioButton
Figma `RadioButton` (65:326) · code `RadioButton` · Also called: radio, single choice, option

One answer out of two to four, all visible at once. It always lives in a `RadioGroup`.

- **Use for:** Two to four options people should compare, such as ways of delivery.
- **Not for:** Five to 15 options → `Select`; Any number of options → `Checkbox`; On or off → `Switch`; Changing the view above a list → `ToggleGroup`.
- **RadioButton properties:** Label:; Show Label; Show Description; Description:; Active=false/true; Box=false/true; Control=left/right.
- **Rules:** MUST be inside a `RadioGroup`. SHOULD have the most common option chosen in advance, unless the choice costs money or gives consent.

### Select
Figma `Select` (345:11530) · code `Select` · Also called: dropdown, picker, option list, drop-down menu

A form field for choosing exactly one of about 5 to 15 known options.

- **Use for:** One value of a form: category, country from a short list, currency; The options do not need explaining or comparing.
- **Not for:** Two to four options → `RadioButton`, which shows them all at once; More than about 15 options, or more than one choice → `Combobox`; On and off → `Switch`; A date or a time → `DatePicker` or `TimePicker`; A menu of actions → a `BottomSheet` with `ActionItem` rows.
- **Select properties:** Placeholder; Show Icon; Icon; State=default/filled/filled-active/active/disabled.
- **Rules:** MUST put a Select of a form inside a `Field`. MUST pass options as data, never as children. SHOULD NOT use it for fewer than five options. MUST NOT build an own menu from `BottomSheet` and rows for choosing a value.

### Slider
Figma `Slider` (17382:13106) · code `Slider` · Also called: range, range slider, volume, price range

Choosing an approximate number, or a range of two numbers, by dragging.

- **Use for:** Volume, brightness, a price range in a filter.
- **Not for:** An exact number → `Input` with `keyboardType="number-pad"`; Two to four steps → `ToggleGroup`.
- **Slider properties:** Range=false/true.
- **Rules:** MUST NOT use it for amounts of money people pay or send. SHOULD choose a `step` that gives at most about 50 positions.

### Switch
Figma `Switch Group` (18684:180466, code `SwitchGroup`), `Switch` (60:450) · code `Switch` · Also called: toggle, on off, setting, preference

Turns a setting on or off at once. `SwitchGroup` names several that belong together.

- **Use for:** Settings, such as notifications or dark mode.
- **Not for:** An answer that is sent with a form → `Checkbox`; One of several options → `RadioButton`; A filter above a list → `Chip`.
- **Switch Group properties:** Switch 6; Switch 5; Switch 4; Switch 3.
- **Switch properties:** Label:; Show Label; Description:; Show Description; Active=false/true; Type=default/box; Toggle=left/right.
- **Rules:** MUST apply the change at once, without a Save button. SHOULD use `controlPosition="right"` in a list of settings.

### Textarea
Figma `InputGroup - Textarea` (20956:23511), `Textarea` (183:74) · code `Textarea` · Also called: multiline input, message, note, comment

Text of more than one line, such as a note or a message.

- **Use for:** Notes, comments, messages, reasons.
- **Not for:** One line → `Input`.
- **InputGroup - Textarea properties:** Placeholder Text; Addon 1 (inline-start); Addon 2 (inline-start); Addon 1 (inline-end); Addon 2 (inline-end); Addon (block-start); Addon (block-end); Type=textarea; State=default/disabled/error/filled/active.
- **Textarea properties:** Placeholder Text; State=default/error/active/filled/disabled.
- **Rules:** MUST stay visible above the keyboard, in a screen that scrolls. SHOULD set `max-h-40` or similar, so a long text does not push the button away.

## Navigation

### BottomNavigation
Figma `Bottom Navigation` (20880:8984) · code `BottomNavigation` · Also called: tab bar, bottom tabs, main menu

Switches between the main sections of the app.

- **Use for:** Three to five sections people switch between often.
- **Not for:** Parts of one screen → `Tabs`; An action, such as "New" → `FloatingButton`; Steps of a flow → `TopBar` with a way back.
- **Rules:** MUST have three to five items. SHOULD keep the labels visible. Icons alone are hard to guess.

### Pagination
Figma `Pagination` (208:1701) · code `Pagination` · Also called: pages, page numbers, next page

Moving between numbered pages.

- **Use for:** Results people return to by number, such as pages of a document.
- **Not for:** Lists and feeds → load more while scrolling, with FlashList in the app; Pictures → `Carousel`.
- **Rules:** MUST NOT use it under an ordinary list. SHOULD scroll to the top after the page changes.

### SearchBar
Figma `Search Bar` (20964:9862), `SearchInput` (20964:10806, code `SearchInput`), `Search Top Bar` (20964:9890, code `SearchTopBar`) · code `SearchBar` · Also called: search, search field, find, filter by text

Searching. `SearchInput` is only the field, `SearchBar` adds Back or a text action, `SearchTopBar` is the top of a whole search screen.

- **Use for:** `SearchTopBar`: a screen that is only for searching; `SearchBar`: a row above a list; `SearchInput`: inside another layout.
- **Not for:** Other text → `Input`; Choosing from a long list in a form → `Combobox`, which has its own search.
- **Search Bar properties:** Action link; Action link:; Left icon; Variant=action-link/back-button.
- **SearchInput properties:** Placeholder:; Icon Right; Addon 2; Addon 3; Addon 4; Value; State=default/filled/active/disabled.
- **Search Top Bar properties:** Scroll=false/true.
- **Rules:** MUST show `Empty` when nothing is found, with the searched text in it. SHOULD search while typing, not only after pressing the key.

### Tabs
Figma `Tabs` (21033:11758) · code `Tabs` · Also called: segmented control, sections of a screen, views

Switching between parts of one screen.

- **Use for:** Two to four views of the same thing, such as All and Unread.
- **Not for:** The main sections of the app → `BottomNavigation`; Filters that can be combined → `Chip`; A value in a form → `RadioButton` or `ToggleGroup`.
- **Tabs properties:** Show 3rd Tabs Trigger; Show 4th Tabs Trigger; Show 5th Tabs Trigger; Show 6th Tabs Trigger; Show 7th Tabs Trigger; Show 8th Tabs Trigger; Style=default/underlined.
- **Rules:** MUST keep the scroll position and typed text of a part when people come back to it. SHOULD NOT have tabs inside tabs.

### TopBar
Figma `Nav Bar` (20939:43855) · code `TopBar` · Also called: header, nav bar, app bar, screen title, back button

The title of the screen, the way back and one or two actions.

- **Use for:** At the top of every screen, except full-screen pictures and the first steps of an app.
- **Not for:** Moving between the main sections → `BottomNavigation`; The top of a search screen → `SearchTopBar`; The title inside a sheet → `title` of `BottomSheet`.
- **Nav Bar properties:** Left Icon; Supported Text; Supported Text:; Title:; Title; Right Actions; Action link; Action link:; Action buttons; Action button 1; Action button 2; Variant=default/custom.
- **Rules:** MUST have `onBackPress` on every screen that was opened from another one. MUST turn off the native header of the navigator. SHOULD use `Screen` in the sample app, which adds the bar and `scroll` by itself.

## Content

### Accordion
Figma `Accordion` (22:1330) · code `Accordion` · Also called: FAQ, collapsible, expandable, show more, details

Questions that open to show their answer.

- **Use for:** Help, frequent questions, details most people skip.
- **Not for:** Content everyone needs → show it; Parts of a screen people switch between → `Tabs`; Rows that open another screen → `ActionItem`.
- **Accordion properties:** Item 8; Item 7; Item 6; Item 5; Item 4; Item 3.
- **Rules:** MUST NOT be put inside another `Accordion`. SHOULD have at least two items.

### AspectRatio
Figma `Aspect Ratio` (28:1540) · code `AspectRatio` · Also called: picture frame, image ratio, video frame, 16:9

Keeps the shape of a picture or video while its width changes.

- **Use for:** Photos, videos, maps.
- **Not for:** Text, which needs to grow with the system text → `Card`.
- **Aspect Ratio properties:** Ratio=1-1/5-4/4-5/4-3/3-4/3-2/2-3/16-10/10-16/1.618-1/1-1.618/16-9/9-16/2-1/1-2/21-9/9-21.
- **Rules:** MUST give the child `className="size-full"`. SHOULD use one ratio for all pictures in a list.

### Avatar
Figma `Avatar Group` (17100:83077, code `AvatarGroup`), `Avatar` (17100:29935) · code `Avatar` · Also called: profile picture, user photo, initials, people

A person or a team in a small circle. `AvatarGroup` shows several, overlapping.

- **Use for:** Profiles, lists of people, comments, approvers.
- **Not for:** Logos of services → `BrandIcon` from the icon sets; Pictures of things → `ItemMedia` or `AspectRatio`.
- **Avatar Group properties:** Item 5; Item 4.
- **Avatar properties:** Fallback Text; Type=image/fallback; Size=12/10/8/6/5.
- **Rules:** MUST always have a `fallbackText`. SHOULD use one size in one list.

### Badge
Figma `Badge Number` (17100:10130, code `BadgeNumber`), `Badge` (26:169) · code `Badge` · Also called: status, tag, label, count, unread, notification dot

A short status or category. `BadgeNumber` is a small count.

- **Use for:** One or two words about a thing: New, Paid, Pending; `BadgeNumber`: how many unread or waiting things there are.
- **Not for:** Something to press → `Chip` or `Button`; A whole sentence → `Alert`.
- **Badge Number properties:** Badge Text; Variant=default/secondary/outline/verified/blue-info/green-success/orange-pending/red-error.
- **Badge properties:** Label:; Show Left Icon; Show Right Icon; Left Icon; Right Icon; Variant=default/secondary/outline/verified/blue-info/green-success/orange-pending/red-error.
- **Rules:** MUST keep one color for one status in the whole app. SHOULD have at most one badge in a row.

### Blockquote
Figma `Typography / Blockquote` (26:245) · code `Blockquote` · Also called: quote, quotation, testimonial

Somebody else's words, set apart from the text.

- **Use for:** A quotation in an article, a review of a customer.
- **Not for:** A warning or a tip → `Alert`.
- **Typography / Blockquote properties:** Text.
- **Rules:** MUST NOT be used to make ordinary text stand out.

### Calendar
Figma `Calendar / Basic` (17179:197284), `With time presets / Item` (18399:35018, code `TimePresets`) · code `Calendar` · Also called: month, booking, availability, date range, time slots

A month in which people choose a day or a range. `TimePresets` offers fixed times.

- **Use for:** Bookings, where seeing the days next to each other helps; `TimePresets`: free times of the chosen day.
- **Not for:** A date in a form → `DatePicker`, which opens this in a sheet; A time people choose freely → `TimePicker`.
- **Calendar / Basic properties:** Show Next Button; Show Previous Button; Type=month-and-year-selector/basic/persian/range-calendar/range-calendar-3-columns; Mobile=false/true.
- **With time presets / Item properties:** State=default/selected/hover.
- **Rules:** MUST take `weekStartsOn` and `locale` from the app, not from the defaults. SHOULD show the chosen date in words near the button that confirms it.

### Card
Figma `Card` (17374:183180) · code `Card` · Also called: panel, box, tile, summary

Groups things that belong together.

- **Use for:** A summary, an offer, a small form.
- **Not for:** Every row of a list → `Item` in an `ItemGroup`; A chart → `ChartCard`; A message → `Alert`.
- **Card properties:** Card Header; Card Content; Card Footer; Swap Content; Swap Footer; Card Title; Card Description.
- **Rules:** MUST NOT be used for each row of a list. SHOULD be used only when space and a heading are not enough to show what belongs together.

### Carousel
Figma `Carousel` (241:1368) · code `Carousel` · Also called: gallery, slider, swipe, photos, slideshow

Pictures or cards people swipe through.

- **Use for:** Photos of one thing, a few equal suggestions.
- **Not for:** Important content, because many people never swipe → `Item` rows or `Card`; Dozens of pictures → FlashList in the app.
- **Carousel properties:** Orientation=horizontal/vertical; Breakpoint=lg/md/sm.
- **Rules:** MUST NOT hide anything people need in a later slide. SHOULD have at most about ten slides.

### Code
Figma `Typography / Code` (40:330), `Typography / InlineCode` (37:58, code `InlineCode`) · code `Code` · Also called: code block, snippet, monospace, command

Technical text in Geist Mono. `Code` shows several lines, `InlineCode` a short value.

- **Use for:** Technical content, such as a command, an API key or an error for support.
- **Not for:** Anything else. Most apps never need it → `Text`.
- **Typography / InlineCode properties:** Text.
- **Rules:** MUST NOT be used for amounts, dates or names.

### Divider
Figma `Divider` (118:2690) · code `Divider` · Also called: separator, line, hr, rule

A thin line between things.

- **Use for:** Between rows or sections that space alone does not separate.
- **Not for:** Between rows of a group → `ItemGroup` has its own lines; Between two ways in a form, with "or" → `FieldSeparator`.
- **Divider properties:** Orientation=horizontal/vertical.
- **Rules:** SHOULD try more space or a heading first. SHOULD NOT be after the last thing.

### Icon
Figma none · code `Icon` · Also called: lucide, symbol, glyph, pictogram

Draws a Lucide icon in a token color.

- **Use for:** Next to text or inside another component's free place, such as `leftAddon`.
- **Not for:** Something to press → `Button` with `version="icon"`; A logo, flag or payment card → [icon sets](../../icon-sets/README.md); A component that takes an icon as a prop → pass `Send`, not `<Icon as={Send} />`.
- **Rules:** MUST import the icon from `lucide-react-native`. MUST check that the icon exists in Lucide before using it. SHOULD use `size-4` next to small text, `size-5` in rows and `size-6` alone.

### Item
Figma `ActionItemGroup` (20981:20757, code `ActionItemGroup`), `Action item` (20981:20594, code `ActionItem`), `ItemGroup` (18672:218902, code `ItemGroup`), `Item / Media` (18672:6043, code `ItemMedia`), `Item` (18672:198607) · code `Item` · Also called: list item, row, cell, settings row, menu item

A row with a picture, text and actions. `ActionItem` is the simple row that leads somewhere. The groups join them.

- **Use for:** `Item`: people, files, payments, settings with a switch; `ActionItem`: a menu or settings, where every row opens another screen.
- **Not for:** Comparing several columns → `Table`; Bullets in a text → `List`; An answer in a form → `RadioButton`, `Checkbox`.
- **Action item properties:** State=enabled/pressed/disabled.
- **ItemGroup properties:** Show Separators.
- **Item / Media properties:** Icon Swap; Variant=icon-simple/icon/image/avatar/avatargroup.
- **Item properties:** Title Text; Description Text; Show Description; Show Title; Show Media; Show Actions; Variant=default/outline/muted; Size=default/small.
- **Rules:** MUST use FlashList in the app for long lists, with `Item` as the row. MUST give an `Item` either `onPress` or `actions` that can be pressed. SHOULD prefer `ActionItem` when every row only opens another screen.

### List
Figma `Typography / List` (26:281) · code `List` · Also called: bullets, bullet points, numbered list, ordered list

Text with bullets or numbers.

- **Use for:** Several short points in an article or help; Steps in an order, with `ordered`.
- **Not for:** Rows people press → `Item` or `ActionItem`; Data → FlashList in the app.
- **Typography / List properties:** Text.
- **Rules:** MUST NOT be used for anything people press.

### ScrollArea
Figma `Scroll-area / Horizontal` (18597:81812), `Scroll-area / Vertical` (18597:81811) · code `ScrollArea` · Also called: scroll view, horizontal scroll, overflow

A bordered frame with its own scrolling.

- **Use for:** A row of small things that scrolls sideways.
- **Not for:** A whole screen → `ScrollView` from React Native, or `Screen` in the sample app; Long lists → FlashList in the app; Pictures that stop one by one → `Carousel`.
- **Rules:** MUST NOT be the main scrolling of a screen. SHOULD be horizontal.

### Table
Figma `Table` (325:388) · code `Table` · Also called: data table, grid, columns, invoice rows

Rows and columns of data people compare.

- **Use for:** Two to four columns where the difference between rows matters, such as a list of fees.
- **Not for:** A list of things → `Item`. On a phone it is almost always better; A trend → a chart.
- **Table properties:** Caption Text; Show Caption; Show Footer; Show 3rd Column; Show 4rd Column; Show 2nd Column; Show 5th Column; Show 6th Column; Show 1st Column; Show Last Column.
- **Rules:** MUST propose rows of `Item` first and use `Table` only when people compare columns. SHOULD have at most four columns.

### Text
Figma `Typography / H1` (468:5645), `Typography / H2` (26:216), `Typography / H3` (26:225), `Typography / H4` (26:234), `Typography / Large` (26:319), `Typography / Lead` (26:314), `Typography / Muted` (36:56), `Typography / P` (26:239), `Typography / Small` (26:324) · code `Text` · Also called: heading, title, paragraph, label, typography, caption

All text in the app, in the right Geist file for each weight.

- **Use for:** Every text outside other components.
- **Not for:** A quotation, bullets or code → `Blockquote`, `List`, `Code`; Text that can be pressed → `Button` with `variant="link"`.
- **Typography / H1 properties:** Text; Breakpoint=desktop/mobile.
- **Typography / H2 properties:** Text.
- **Typography / H3 properties:** Text.
- **Typography / H4 properties:** Text.
- **Typography / Large properties:** Text.
- **Typography / Lead properties:** Text.
- **Typography / Muted properties:** Text.
- **Typography / P properties:** Text.
- **Typography / Small properties:** Text.
- **Rules:** MUST import `Text` from the library, never from `react-native`. MUST use color tokens such as `text-muted-foreground`. SHOULD let text wrap. `numberOfLines` is for rows where the whole text is one press away.

## Feedback

### Alert
Figma `Alert` (26:160) · code `Alert` · Also called: banner, warning, error message, notice, inline message, callout

A message that stays on the screen until its reason is gone.

- **Use for:** A failed request, a warning or a result that concerns the whole screen or a section.
- **Not for:** An error of one field → `errorText` of `Field`; Confirming what just happened → `toast()`; A decision people must make → `BottomSheet`; Nothing to show → `Empty`.
- **Alert properties:** Description:; Title:; Icon Name; Title; Description; Icon; Button; Variant=default/info/success/warning/error.
- **Rules:** MUST offer a way out when a request failed, usually `buttonText="Try again"`. MUST be placed above the content it concerns. SHOULD have at most one on a screen.

### BottomSheet
Figma `Bottom sheet` (244:2831) · code `BottomSheet` · Also called: sheet, drawer, modal, dialog, action sheet, slide-up panel

A panel that slides up over the screen for a short task or a choice that belongs to that screen.

- **Use for:** Filters, a form with a few fields, details of one thing; A short menu of actions, made of `ActionItem` rows.
- **Not for:** Choosing a value in a form → `Select`, `Combobox`, `DatePicker` or `TimePicker`. They open their own sheet; A message without a choice → `Alert` on the screen; Confirming what just happened → `toast()`; A long form or several steps → a normal screen.
- **Bottom sheet properties:** Show Header; Show Footer; Show Dragger; Variant=default/expandable-default/expandable-expanded/full-screen.
- **Rules:** MUST use `BottomSheet` for a panel over the screen, never `Modal` or `@gorhom/bottom-sheet` directly. MUST keep it mounted and change `open`. MUST set `open` to `false` before navigating away. SHOULD have at most two buttons in the footer, the main one last. SHOULD NOT open a sheet from a sheet. `Select`, `Combobox`, `DatePicker` and `TimePicker` inside are fine.

### Empty
Figma `Empty` (18672:2962) · code `Empty` · Also called: empty state, no results, no data, blank slate

Says why there is nothing to show and what to do next.

- **Use for:** An empty list, no search results, filters that match nothing.
- **Not for:** A request that failed → `Alert` with "Try again"; Content that is still loading → `Skeleton`.
- **Empty properties:** Show Media; Title Text; Description Text; Show Description; Show Title.
- **Rules:** MUST be handled for every list and every search. SHOULD offer one next step. After filtering it is "Clear filters".

### Progress
Figma `Progress` (296:4740) · code `Progress` · Also called: progress bar, upload, percentage, steps

Shows how much of something is done.

- **Use for:** Uploads, downloads, steps with a known end, a used part of a limit.
- **Not for:** Waiting of an unknown length → `Spinner`; The first loading of a screen → `Skeleton`; A value people set → `Slider`.
- **Progress properties:** Percent=100%/75%/50%/25%/0%.
- **Rules:** MUST show real progress only. SHOULD offer Cancel for work longer than about 10 seconds.

### Skeleton
Figma `Skeleton` (295:462) · code `Skeleton` · Also called: loading placeholder, shimmer, content loader

Gray shapes in the place of content that is loading for the first time.

- **Use for:** The first loading of a screen whose layout is known.
- **Not for:** After an action → `loading` of `Button`; Loading again what is already shown → keep the old content; An unknown layout → `Spinner`.
- **Skeleton properties:** Variant=default/card/text.
- **Rules:** MUST have the shape and number of rows of the real content, so nothing jumps. SHOULD NOT be shown for waits under about half a second.

### Spinner
Figma `Spinner` (18665:25956) · code `Spinner` · Also called: loader, loading, activity indicator

Shows that something is happening and the length is unknown.

- **Use for:** Short waits, usually 1 to 10 seconds; Loading more rows at the end of a list.
- **Not for:** Inside a button → `loading` of `Button`; The first loading of a screen with a known layout → `Skeleton`; A known length → `Progress`.
- **Spinner properties:** Icon; Size=8/6/5/4/3; Spin Degree (for animation)=0/90/180/270.
- **Rules:** MUST be replaced by `Alert` when the waiting ends with a failure. SHOULD NOT cover a whole screen that already has content.

### toast
Figma `Sonner` (18482:48401) · code `toast` · Also called: snackbar, sonner, notification, confirmation, undo

A short message that confirms what just happened and disappears by itself. It is a function, not a component.

- **Use for:** Saved, sent, copied; Deleted, with Undo.
- **Not for:** An error people must act on → `Alert`; An error of one field → `errorText` of `Field`; A decision → `BottomSheet`.
- **Sonner properties:** Description; Title Text; Description Text; Action; Icon; State=default/focus.
- **Rules:** MUST offer Undo after deleting something that can be returned. MUST dismiss or replace a `loading` message when the work ends, also when it fails. SHOULD NOT confirm what people can see by themselves, such as a switch that moved.

## Charts

### Charts
Figma `Chart / Area Chart` (517:111675, code `AreaChart`), `Chart / Bar Chart` (449:7503, code `BarChart`), `_Chart / Card` (579:7003, code `ChartCard`), `Charts / Legend` (449:7467, code `ChartLegend`), `Charts / Tooltip` (523:8354, code `ChartTooltip`), `Chart / Pie Chart / Donut` (523:7880, code `PieChart`), `Chart / Pie Chart / Donut / Interactive` (523:9062, code `PieChart`), `Chart / Line Chart` (520:6888, code `LineChart`), `Chart / Pie Chart / Full` (523:7181, code `PieChart`), `Chart / Radar Chart` (524:3257, code `RadarChart`), `Chart / Radial Chart ` (533:6153, code `RadialChart`) · code `Charts` · Also called: graph, plot, bar, line, area, pie, donut, radar, gauge, statistics

Numbers where the shape says more than the figures.

- **Use for:** Comparing things → `BarChart`, with long names `orientation="horizontal"`; Change over time → `LineChart`; Change over time and the total → `AreaChart` with `stacked`; Parts of a whole, at most five → `PieChart`; One value out of a maximum → `RadialChart` with `max` and `centerText`; Several qualities of the same thing → `RadarChart`.
- **Not for:** One or two numbers → write them with `Text`; Exact values people compare → `Table`; How much of a task is done → `Progress`.
- **Chart / Area Chart properties:** Show Legend; Show Grid; Type=basic/linear/step/stacked/stacked-expanded; Gradient=false/true.
- **Chart / Bar Chart properties:** Show Grid; Show Legend; Type=basic/horizontal/mixed/custom-label/active/stacked/label/negative/multiple.
- **_Chart / Card properties:** Slot (swap it with your content); Footer Text; Footer Descripion Text; Icon.
- **Charts / Legend properties:** Item 2; Item 3; Item 4; Item 5.
- **Charts / Tooltip properties:** Header; Show Header; Show Footer; Show 2nd Item; Show 3rd Item.
- **Chart / Pie Chart / Donut properties:** Show Text; Donut Text; Description Text; Type=basic/active/stacked.
- **Chart / Pie Chart / Donut / Interactive properties:** Show Item 1; Show Item 2; Show Item 3; Show Item 4; Show Item 5.
- **Chart / Line Chart properties:** Show Legend; Show Grid; Type=basic/dots/label/dots-colors/linear/step/multiple.
- **Chart / Pie Chart / Full properties:** Show Label List; Show Legend; Type=basic/label.
- **Chart / Radar Chart properties:** Show Radius Axis; Show Grid; Show Label; Show Legend; Type=basic/grid-custom/grid-filled/grid-circle/no-lines/grid-circle-filled/dots/multiple/lines-only.
- **Chart / Radial Chart  properties:** Type=basic/label/grid/text/shape/stacked.
- **Rules:** MUST pick the chart by the question it answers, as in "When to use". MUST put every chart in a `ChartCard` or under its own heading. SHOULD have at most three series, and at most five slices with the rest as "Other".

## Setup

### MobileUIProvider
Figma none · code `MobileUIProvider` · Also called: provider, setup, root, portal

Prepares the app for everything that opens above a screen.

- **Use for:** Once, around the whole app, above navigation.
- **Not for:** Around one screen or one component → it is already around the app.
- **Rules:** MUST be in the app exactly once, in the root layout.

## Icon sets

Coloured pictures, not general icons. General icons are Lucide (page 🔴 Icons).
- `Social Media Icon` (43:397) → `BrandIcon` from `@vacuumlabs/mobile-ui/brand-icons`
- `Crypto Icon` (43:27699) → `CryptoIcon` from `@vacuumlabs/mobile-ui/crypto-icons`
- `Flag` (43:2903) → `Flag` from `@vacuumlabs/mobile-ui/flags`
- `Payment Method Icon` (43:11329) → `PaymentIcon` from `@vacuumlabs/mobile-ui/payment-icons`
- `Store Badge` (43:27724) → `StoreBadge` from `@vacuumlabs/mobile-ui/store-badges`
