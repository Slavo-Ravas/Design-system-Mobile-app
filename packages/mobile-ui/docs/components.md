# Component index

<!-- Generated from the component specs by scripts/build-components-index.mjs. Do not edit. -->

Every component of `@vacuumlabs/mobile-ui`: what it is for and where its **spec** is. **Agents:** find the component here,
then read its spec before using it. The spec has the props, variants, states, accessibility, correct and incorrect
examples and the rules. Do not invent props or variants that the spec does not list.

**This list is complete: the system has exactly these 78 components (the 47 in bold and the parts named
with them), plus the icon sets.** A component that is not on this page does not exist. Say so instead of guessing,
and pick an existing one: the names agents most often guess are in [Names that do not exist](#names-that-do-not-exist).

Import from `@vacuumlabs/mobile-ui`. Figma file: [VL Mobile Kit](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library).
Tokens (colours, radius, type, shadows, each with its purpose): the readable table [tokens.md](tokens.md) with the
class names, and the same as data in [tokens.json](../tokens/tokens.json) (W3C format). Which component to pick for
which job: the "Choosing" table in `CLAUDE.md` and the design rules in `docs/design-rules/` (`project.config.json` says which file applies).
The same index as data, with every prop, allowed value, key and rule: [components.json](components.json).

## Setup

| Component | Purpose | Also called | Spec | Figma |
|---|---|---|---|---|
| **MobileUIProvider** | Prepares the app for everything that opens above a screen. | provider, setup, root, portal | [spec](../src/components/provider/README.md) | none |

## Actions

| Component | Purpose | Also called | Spec | Figma |
|---|---|---|---|---|
| **Button** | Starts an action: save, send, confirm, or move to the next step. | action button, CTA, submit button, icon button | [spec](../src/components/button/README.md) | [37:931](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=37-931) |
| **ButtonGroup** + `InputButtonGroup` | Joins two to four short, related actions into one strip. `InputButtonGroup` joins an input with a button. | joined buttons, split button, stepper, input with a button | [spec](../src/components/button-group/README.md) | [18672:224279](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18672-224279) |
| **Chip** | A small filter above a list that people turn on and off. | filter, filter chip, tag filter, pill | [spec](../src/components/chip/README.md) | [21034:1080](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=21034-1080) |
| **FloatingButton** | The one most important action of a screen, always within reach above the content. | FAB, floating action button, compose button, add button | [spec](../src/components/floating-button/README.md) | [20937:20966](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=20937-20966) |
| **Toggle** + `ToggleGroup` | A button that stays pressed. `ToggleGroup` joins several and keeps one or more of them on. | toggle button, formatting button, on off button, option buttons | [spec](../src/components/toggle/README.md) | [124:27](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=124-27) |

## Forms

| Component | Purpose | Also called | Spec | Figma |
|---|---|---|---|---|
| **Checkbox** + `CheckboxGroup` | An answer yes or no that is sent with a form. `CheckboxGroup` names several that belong together. | tick box, agree to terms, multiple choice, check list | [spec](../src/components/checkbox/README.md) | [46:112](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=46-112) |
| **Combobox** | Choosing one or more options from a long list, with search. | searchable select, autocomplete, multi select, country picker, people picker | [spec](../src/components/combobox/README.md) | [430:4114](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=430-4114) |
| **DatePicker** + `TimePicker` | A date or a range of dates in a form. `TimePicker` does the same for a time. | date field, date input, date range, birthday, time field | [spec](../src/components/date-picker/README.md) | [334:4051](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=334-4051) |
| **Field** + `FieldSeparator` | Gives a form control its label, help and error, on screen and for screen readers. `FieldSeparator` divides a form. | form field, label, helper text, error message, validation | [spec](../src/components/field/README.md) | [18684:15220](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18684-15220) |
| **Input** + `InputAddonButton` + `InputCheck` | One line of text typed by a person. `InputAddonButton` is a small button inside it, `InputCheck` a mark that the value is right. | text field, text input, email, password, number, addon, prefix, suffix | [spec](../src/components/input/README.md) | [18672:226415](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18672-226415) |
| **InputComplex** | A taller input with its label inside, for a few important values. | input with inner label, floating label, outlined input, amount input | [spec](../src/components/input-complex/README.md) | [20987:1172](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=20987-1172) |
| **InputOTP** | A short code from an SMS, an email or an authenticator app, one box for each digit. | one-time code, verification code, PIN, SMS code, 2FA | [spec](../src/components/input-otp/README.md) | [81:141](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=81-141) |
| **RadioButton** + `RadioGroup` | One answer out of two to four, all visible at once. It always lives in a `RadioGroup`. | radio, single choice, option | [spec](../src/components/radio-button/README.md) | [65:326](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=65-326) |
| **Select** | A form field for choosing exactly one of about 5 to 15 known options. | dropdown, picker, option list, drop-down menu | [spec](../src/components/select/README.md) | [345:11530](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=345-11530) |
| **Slider** | Choosing an approximate number, or a range of two numbers, by dragging. | range, range slider, volume, price range | [spec](../src/components/slider/README.md) | [17382:13106](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=17382-13106) |
| **Switch** + `SwitchGroup` | Turns a setting on or off at once. `SwitchGroup` names several that belong together. | toggle, on off, setting, preference | [spec](../src/components/switch/README.md) | [60:450](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=60-450) |
| **Textarea** | Text of more than one line, such as a note or a message. | multiline input, message, note, comment | [spec](../src/components/textarea/README.md) | [183:74](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=183-74) |

## Navigation

| Component | Purpose | Also called | Spec | Figma |
|---|---|---|---|---|
| **BottomNavigation** | Switches between the main sections of the app. | tab bar, bottom tabs, main menu | [spec](../src/components/bottom-navigation/README.md) | [20880:8984](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=20880-8984) |
| **Pagination** | Moving between numbered pages. | pages, page numbers, next page | [spec](../src/components/pagination/README.md) | [208:1701](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=208-1701) |
| **SearchBar** + `SearchInput` + `SearchTopBar` | Searching. `SearchInput` is only the field, `SearchBar` adds Back or a text action, `SearchTopBar` is the top of a whole search screen. | search, search field, find, filter by text | [spec](../src/components/search-bar/README.md) | [20964:9862](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=20964-9862) |
| **Tabs** | Switching between parts of one screen. | segmented control, sections of a screen, views | [spec](../src/components/tabs/README.md) | [21033:11758](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=21033-11758) |
| **TopBar** | The title of the screen, the way back and one or two actions. | header, nav bar, app bar, screen title, back button | [spec](../src/components/top-bar/README.md) | [20939:43855](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=20939-43855) |

## Content

| Component | Purpose | Also called | Spec | Figma |
|---|---|---|---|---|
| **Accordion** | Questions that open to show their answer. | FAQ, collapsible, expandable, show more, details | [spec](../src/components/accordion/README.md) | [22:1330](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=22-1330) |
| **AspectRatio** | Keeps the shape of a picture or video while its width changes. | picture frame, image ratio, video frame, 16:9 | [spec](../src/components/aspect-ratio/README.md) | [28:1540](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=28-1540) |
| **Avatar** + `AvatarGroup` | A person or a team in a small circle. `AvatarGroup` shows several, overlapping. | profile picture, user photo, initials, people | [spec](../src/components/avatar/README.md) | [17100:29935](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=17100-29935) |
| **Badge** + `BadgeNumber` | A short status or category. `BadgeNumber` is a small count. | status, tag, label, count, unread, notification dot | [spec](../src/components/badge/README.md) | [26:169](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=26-169) |
| **Blockquote** | Somebody else's words, set apart from the text. | quote, quotation, testimonial | [spec](../src/components/blockquote/README.md) | [26:245](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=26-245) |
| **Calendar** + `TimePresets` | A month in which people choose a day or a range. `TimePresets` offers fixed times. | month, booking, availability, date range, time slots | [spec](../src/components/calendar/README.md) | [17179:197284](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=17179-197284) |
| **Card** | Groups things that belong together. | panel, box, tile, summary | [spec](../src/components/card/README.md) | [17374:183180](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=17374-183180) |
| **Carousel** + `CarouselItem` | Pictures or cards people swipe through. | gallery, slider, swipe, photos, slideshow | [spec](../src/components/carousel/README.md) | [241:1368](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=241-1368) |
| **Code** + `InlineCode` | Technical text in Geist Mono. `Code` shows several lines, `InlineCode` a short value. | code block, snippet, monospace, command | [spec](../src/components/code/README.md) | [40:330](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=40-330) |
| **Divider** | A thin line between things. | separator, line, hr, rule | [spec](../src/components/divider/README.md) | [118:2690](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=118-2690) |
| **Icon** | Draws a Lucide icon in a token color. | lucide, symbol, glyph, pictogram | [spec](../src/components/icon/README.md) | none |
| **Item** + `ItemMedia` + `ItemGroup` + `ActionItem` + `ActionItemGroup` | A row with a picture, text and actions. `ActionItem` is the simple row that leads somewhere. The groups join them. | list item, row, cell, settings row, menu item | [spec](../src/components/item/README.md) | [18672:198607](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18672-198607) |
| **List** | Text with bullets or numbers. | bullets, bullet points, numbered list, ordered list | [spec](../src/components/list/README.md) | [26:281](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=26-281) |
| **ScrollArea** | A bordered frame with its own scrolling. | scroll view, horizontal scroll, overflow | [spec](../src/components/scroll-area/README.md) | [18597:81811](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18597-81811) |
| **Table** | Rows and columns of data people compare. | data table, grid, columns, invoice rows | [spec](../src/components/table/README.md) | [325:388](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=325-388) |
| **Text** | All text in the app, in the right Geist file for each weight. | heading, title, paragraph, label, typography, caption | [spec](../src/components/text/README.md) | [26:239](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=26-239) |

## Feedback

| Component | Purpose | Also called | Spec | Figma |
|---|---|---|---|---|
| **Alert** | A message that stays on the screen until its reason is gone. | banner, warning, error message, notice, inline message, callout | [spec](../src/components/alert/README.md) | [26:160](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=26-160) |
| **BottomSheet** + `BottomSheetFooter` | A panel that slides up over the screen for a short task or a choice that belongs to that screen. | sheet, drawer, modal, dialog, action sheet, slide-up panel | [spec](../src/components/bottom-sheet/README.md) | [244:2831](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=244-2831) |
| **Empty** | Says why there is nothing to show and what to do next. | empty state, no results, no data, blank slate | [spec](../src/components/empty/README.md) | [18672:2962](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18672-2962) |
| **Progress** | Shows how much of something is done. | progress bar, upload, percentage, steps | [spec](../src/components/progress/README.md) | [296:4740](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=296-4740) |
| **Skeleton** + `SkeletonBlock` | Gray shapes in the place of content that is loading for the first time. | loading placeholder, shimmer, content loader | [spec](../src/components/skeleton/README.md) | [295:462](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=295-462) |
| **Spinner** | Shows that something is happening and the length is unknown. | loader, loading, activity indicator | [spec](../src/components/spinner/README.md) | [18665:25956](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18665-25956) |
| **toast** | A short message that confirms what just happened and disappears by itself. It is a function, not a component. | snackbar, sonner, notification, confirmation, undo | [spec](../src/components/toast/README.md) | [18482:48401](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=18482-48401) |

## Charts

| Component | Purpose | Also called | Spec | Figma |
|---|---|---|---|---|
| **Charts** + `BarChart` + `LineChart` + `AreaChart` + `PieChart` + `RadarChart` + `RadialChart` + `ChartCard` + `ChartLegend` + `ChartTooltip` | Numbers where the shape says more than the figures. | graph, plot, bar, line, area, pie, donut, radar, gauge, statistics | [spec](../src/components/chart/README.md) | [449:7503](https://www.figma.com/design/9mpQpAPVTVY6FsxGdLL8Yu/Mobile-App-Library?node-id=449-7503) |

## Icon sets

`Flag`, `PaymentIcon`, `CryptoIcon`, `BrandIcon` and `StoreBadge` have their own import paths. See [icon sets](../src/icon-sets/README.md).

## Names that do not exist

None of these is a component of `@vacuumlabs/mobile-ui`. Do not import them; use the component on the right.
A name that is neither here nor in the tables above is not in the system either. When a question is about such a
component (its props, or how it compares with another one), answer first that **it is not in this system**; only then
suggest the closest existing component.

| Does not exist | Instead | Spec |
|---|---|---|
| `Collapsible`, `AccordionTrigger`, `AccordionContent`, `Disclosure` | use `Accordion` with `items` | [spec](../src/components/accordion/README.md) |
| `Banner`, `AlertTitle`, `AlertDescription`, `InlineMessage`, `Callout`, `AlertBanner`, `AlertBox`, `InfoBanner`, `ErrorBanner`, `Notice` | use `Alert` with `title` and `description` | [spec](../src/components/alert/README.md) |
| `ImageFrame`, `ResponsiveImage` | use `AspectRatio` with `Image` | [spec](../src/components/aspect-ratio/README.md) |
| `AvatarImage`, `AvatarFallback`, `UserPicture`, `ProfilePicture`, `UserAvatar` | use `source` and `fallbackText` of `Avatar` | [spec](../src/components/avatar/README.md) |
| `Tag`, `Pill`, `StatusBadge`, `NotificationDot`, `StatusPill` | use `Badge` or `BadgeNumber` | [spec](../src/components/badge/README.md) |
| `Quote`, `PullQuote` | use `Blockquote` | [spec](../src/components/blockquote/README.md) |
| `TabBar`, `BottomTabs`, `NavigationMenu`, `Sidebar`, `HamburgerMenu`, `TabNavigator` | use `BottomNavigation`, with the rest of the sections in an `ActionItemGroup` on the last one | [spec](../src/components/bottom-navigation/README.md) |
| `Dialog`, `AlertDialog`, `Modal`, `Sheet`, `Drawer`, `ActionSheet`, `Popover`, `BottomDrawer`, `SheetModal`, `BottomModal`, `ConfirmDialog` | use `BottomSheet`, or the system dialog for a confirmation | [spec](../src/components/bottom-sheet/README.md) |
| `IconButton`, `LinkButton`, `PrimaryButton`, `TextButton`, `GhostButton`, `IconOnlyButton` | use `Button` with `version` or `variant` | [spec](../src/components/button/README.md) |
| `SplitButton`, `ButtonBar` | use `Button`, with more choices in a `BottomSheet` | [spec](../src/components/button-group/README.md) |
| `RangeCalendar`, `MonthPicker`, `TimeSlots` | use `Calendar` with `mode="range"`, and `TimePresets` | [spec](../src/components/calendar/README.md) |
| `CardHeader`, `CardContent`, `CardFooter`, `CardTitle`, `CardDescription`, `Paper`, `CardView`, `Tile` | use `title`, `description`, `children` and `footer` of `Card` | [spec](../src/components/card/README.md) |
| `Slideshow`, `Swiper`, `CarouselContent`, `CarouselNext` | use `Carousel` with `CarouselItem` | [spec](../src/components/carousel/README.md) |
| `Chart`, `DonutChart`, `ChartContainer`, `Sparkline`, `Gauge`, `ScatterChart` | use one of the six charts, `PieChart` with `variant="donut"` for a donut | [spec](../src/components/chart/README.md) |
| `CheckboxItem`, `CheckList`, `CheckboxField` | use `Checkbox` in a `CheckboxGroup` | [spec](../src/components/checkbox/README.md) |
| `FilterChip`, `ChipGroup`, `FilterPill`, `ChoiceChip` | use `Chip` in a row | [spec](../src/components/chip/README.md) |
| `CodeBlock`, `Kbd`, `Pre` | use `Code` or `InlineCode` | [spec](../src/components/code/README.md) |
| `Autocomplete`, `MultiSelect`, `Command`, `TagInput`, `SearchableSelect`, `AutocompleteInput` | use `Combobox`, with `multiple` for more choices | [spec](../src/components/combobox/README.md) |
| `DateInput`, `DateTimePicker`, `DateRangePicker`, `TimeInput`, `DateField`, `DatePickerInput`, `TimeField` | use `DatePicker` with `mode="range"`, and `TimePicker` next to it for a time | [spec](../src/components/date-picker/README.md) |
| `Separator`, `HorizontalRule` | use `Divider` | [spec](../src/components/divider/README.md) |
| `EmptyState`, `NoResults`, `EmptyTitle`, `EmptyView` | use `Empty` with `title` and `description` | [spec](../src/components/empty/README.md) |
| `FormField`, `FormItem`, `FormMessage`, `Label`, `HelperText`, `Tooltip` | use `Field` with `label`, `description` and `errorText` | [spec](../src/components/field/README.md) |
| `FAB`, `FloatingActionButton`, `SpeedDial` | use `FloatingButton`, more choices go in a `BottomSheet` | [spec](../src/components/floating-button/README.md) |
| `SvgIcon`, `IconSymbol`, `MaterialIcons`, `Ionicons` | use `Icon` with a Lucide icon | [spec](../src/components/icon/README.md) |
| `TextInput`, `TextField`, `PasswordInput`, `NumberInput`, `InputGroup`, `InputField`, `EmailInput`, `PasswordField` | use `Input` with `secureTextEntry`, `keyboardType` or an addon | [spec](../src/components/input/README.md) |
| `FloatingLabelInput`, `AmountInput`, `CurrencyInput` | use `InputComplex` with `prefix` or `suffix` | [spec](../src/components/input-complex/README.md) |
| `PinInput`, `OTPInput`, `CodeInput` | use `InputOTP` | [spec](../src/components/input-otp/README.md) |
| `ListItem`, `ListRow`, `Cell`, `MenuItem`, `ItemTitle`, `ItemContent`, `ListTile`, `RowItem`, `SettingsItem` | use `Item` or `ActionItem` | [spec](../src/components/item/README.md) |
| `BulletList`, `OrderedList`, `UnorderedList` | use `List`, with `ordered` for numbers | [spec](../src/components/list/README.md) |
| `Breadcrumb`, `LoadMore` | use `TopBar` with a way back, and FlashList for loading more | [spec](../src/components/pagination/README.md) |
| `ProgressBar`, `Stepper`, `ProgressCircle`, `ProgressIndicator`, `LinearProgress` | use `Progress`, or `RadialChart` with `max` for a ring | [spec](../src/components/progress/README.md) |
| `ThemeProvider`, `ToastProvider`, `PortalHost` | `MobileUIProvider` does what is needed | [spec](../src/components/provider/README.md) |
| `Radio`, `RadioGroupItem`, `RadioCard` | use `RadioButton`, with `box` for a card | [spec](../src/components/radio-button/README.md) |
| `ScrollBar`, `ScrollContainer` | use `ScrollArea` | [spec](../src/components/scroll-area/README.md) |
| `SearchField`, `SearchHeader`, `SearchBox`, `SearchInputField` | use `SearchInput` or `SearchTopBar` | [spec](../src/components/search-bar/README.md) |
| `SelectItem`, `SelectTrigger`, `SelectContent`, `Dropdown`, `DropdownMenu`, `Picker`, `SelectField`, `DropdownSelect`, `SelectBox` | use `Select` with `options` | [spec](../src/components/select/README.md) |
| `Shimmer`, `Placeholder`, `ContentLoader`, `SkeletonLoader`, `LoadingPlaceholder` | use `Skeleton` | [spec](../src/components/skeleton/README.md) |
| `RangeSlider`, `Range` | use `Slider` with a pair in `value` | [spec](../src/components/slider/README.md) |
| `Loader`, `ActivityIndicator`, `LoadingIndicator`, `LoadingSpinner`, `CircularProgress` | use `Spinner` | [spec](../src/components/spinner/README.md) |
| `SwitchItem`, `SettingsRow`, `ToggleSwitch`, `SwitchField` | use `Switch` with `label` and `description` | [spec](../src/components/switch/README.md) |
| `DataTable`, `DataGrid`, `TableRow`, `TableCell`, `TableHeader` | use `Table` with `columns` and `rows` | [spec](../src/components/table/README.md) |
| `TabsList`, `TabsTrigger`, `TabsContent`, `SegmentedControl`, `TabView`, `SegmentedTabs` | use `Tabs` with `items` and show the content yourself | [spec](../src/components/tabs/README.md) |
| `Heading`, `Typography`, `Title`, `Paragraph`, `Caption` | use `Text` with `variant` | [spec](../src/components/text/README.md) |
| `TextArea`, `MultilineInput`, `RichTextEditor`, `TextAreaField`, `CommentInput` | use `Textarea` | [spec](../src/components/textarea/README.md) |
| `Toast`, `Toaster`, `Snackbar`, `Sonner`, `useToast`, `ToastMessage`, `Notification`, `SnackbarMessage` | use `toast()`. `MobileUIProvider` draws it | [spec](../src/components/toast/README.md) |
| `ToggleButton`, `ToggleGroupItem`, `ToggleChip` | use `Toggle`, or `options` of `ToggleGroup` | [spec](../src/components/toggle/README.md) |
| `Header`, `NavBar`, `AppBar`, `NavigationBar`, `TopAppBar`, `ScreenHeader`, `TopNavigation` | use `TopBar` | [spec](../src/components/top-bar/README.md) |
