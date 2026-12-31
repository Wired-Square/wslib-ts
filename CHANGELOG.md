# Changelog

## `@wired-square/kit`

### 0.4.30

- `BatteryGauge` (`label`, `level`, `flow`, `colour`): an upright battery filled to its percent in a colour the app
  picks, with a bolt while charging and an arrow while discharging. It is read as one phrase, such as "House battery:
  62%, charging". A `level` left out is read as unknown and drawn with a dashed outline, apart from an empty one.
- `theme.css` defines tokens 0.8.0's two new tokens.

### 0.4.29

- `toast.good`, `warn`, `bad` and `neutral` take `{ keep: true }`, for a toast raised just before navigating: it outlasts
  the next `toast.clear()` and is taken down by the one after. The 5 s of `good` and `neutral` is unchanged.
- The package carries a `CHANGELOG.md`, holding its own section of the repository's.

### 0.4.28

- `toast.clear()` takes down every toast, for an app to call when the location changes, so that one page's failure is not
  read as the next page's.
- `MenuItem` and `MenuItemUnavailable` take a `why` of `null`, the same as none.
- A `Menu` in a right-aligned table cell no longer takes the cell's alignment for words that are not items, such as a
  `MenuNotice`'s.
- Optional props and options take an explicit `undefined`, the same as leaving them out, for a caller under
  `exactOptionalPropertyTypes`. A glyph given to `IconSet` as `undefined` keeps the outer set's.

### 0.4.27

- `Select` takes `options`, a list of `{ value, label, disabled }` drawn in place of its children, and `onValue` then
  gets their own type. The choice follows `value` as the options arrive, are replaced or change order, and is blank
  while none matches. With no `value`, replacing the options keeps the person's choice while it is still offered.
- `Text` takes `tone="ink"`, the default ink whatever colour is inherited, and `italic`.
- `Stack`, `Row` and `Text` take `grow`, to take the space left in the `Row` or `Stack` around them, and `shrink`, to
  be narrower than their content, so a long value truncates or wraps rather than overflowing. Neither implies the other.
- `Toggle` takes `labelShown`, which draws its label beside the switch, where a click on the words turns it too. `field()`
  in `./testing` finds a switch, or any input, by its `aria-label` as well.
- A double-click on a `Toggle`'s shown label no longer selects its words.
- `NothingYet` takes `action`, an element under the note, such as a button that adds the first one.

### 0.4.26

- `createServerDraft` is an editable copy of a value the server owns. It follows the server until it is edited, then
  keeps the edit until a reset; `perField` does that for each field on its own, and `differs` replaces the comparison.
- `createRowList` is that over a list whose order means nothing, with `patch`, `add`, `remove` and `changes`.
  `canonicalText`, in `./core` too, is the text it compares rows by, for a `comparable` of the app's own.
- `RowList` draws editable rows under one line of headings, or a heading over each cell in a narrow container. A patched
  row keeps its inputs, so typing keeps the focus.
- `MaskedValue` shows a sensitive value only while its button is held, behind a mask that does not give away its length.
  `maskPartial`, in `./core` too, is the mask as a string. `IconSet` takes `masked` and `revealed`, both optional.
- `openMenu`, `chooseItem` and `itemDisabled` in `./testing` drive a `Menu` by its words.
- `saveFile`, in `./core` too, saves generated content as a download.

### 0.4.25

- `StackedCell` puts two short lines in one table cell, with both in its tooltip. The lower leads, or the upper with
  `lead="over"`, in the default ink whatever the cell's colour.
- `useNow(intervalMs)` is the time as a signal, one clock per interval however many callers, stopped while the page is
  hidden and right at once when it is shown again. `FeedStatus`'s age and `DateModes`' relative times share it, so they
  no longer tick on a hidden page.
- `passkeysWork`, `answerWithPasskey` and `makePasskey`, in `./core` too, pass a server's WebAuthn JSON to the browser
  and its credential back, throwing the caller's sentence as a `Refusal` when the browser gives none. The options take
  generated wire types, whose enumerations are plain strings, without a cast.
- `createProof` retries an act each time the person confirms it is them after the server asks, and refuses it when they
  give up. Acts that wait at once share one prompt.
- `LeaveGuard` asks before the page is left, closed or reloaded while there is something to lose. It takes the router's
  `useBeforeLeave` as a prop, so the kit has no router peer.

### 0.4.24

- The optional `vitest` peer takes 3.2 as well as 4 and 5.
- `solid-js` is an optional peer, as `./core` needs nothing installed beside it. An app that uses the components still
  installs `solid-js` itself; one that leaves it out now fails at build rather than getting an install warning.

### 0.4.23

- `SelectOrAdd` with no form around it closes its text box to the list on a click elsewhere, such as on a Save button,
  while the box is blank or holds a value already in `options`. It stayed open after a save that changed neither
  `value` nor `options`.

### 0.4.22

- `SelectOrAdd`'s text box closes to the list when the form around it is submitted with the box blank or holding a value
  already in `options`. Such a save changes neither `value` nor `options`, so the box stayed open after it.
- `SelectOrAdd` no longer lists a value that was replaced once new `options` arrive without it.

### 0.4.21

- `SelectOrAdd` is a labelled dropdown of the values already in use whose last choice swaps it for a text box, so people
  pick the same wording and can still add one. The Back button or Escape returns to the list and the value held before,
  leaving a dialog around it open. The box closes by itself when the caller changes `value`, or when `options` gain the
  value typed, as after a save. A `value` outside `options` is listed after them.

### 0.4.20

- `PlacePicture` is a dialog that moves and sizes a picture in a square frame, by drag, pinch, wheel, arrow keys or a
  slider, never past the picture's edge, and hands `onPlaced` a square JPEG redrawn from the pixels, with no EXIF. It
  takes a `mask` of `circle` or `square`, the most pixels a side as `size`, the `background` behind transparent parts,
  and its title, verb and hint. A refusal from `onPlaced` stays in the dialog, and nothing moves while it saves.
- `readPicture` decodes a chosen file for it, refusing with a sentence one the browser cannot read as a picture.

### 0.4.19

- `SchemePicker` takes `compact`: one button showing the current scheme's glyph, named "Colour scheme: Dark" say,
  opening a `Menu` of the `choices` as radios, each its glyph and a word. It is sized as an `IconButton` is, by the
  control tokens, and draws in the colour it inherits, its hover and open fill a veil of that colour, so it sits on a
  bar of the host's own colour; a host whose bar hides the focus ring sets `--app-focus` on the bar.

### 0.4.18

- `Text`'s `caps` spaces its letters by `--app-caps-tracking`, so an app tracks its captions wider or tighter by
  setting the token.
- `Text` takes `size="2xl"` and `size="3xl"`, the two steps above `xl`, and `as="h1"` for a screen's heading. A
  `Section`'s title takes its size from `--app-font-size-2xl`, keeping its own line height and weight, so it draws as
  before. `theme.css` defines tokens 0.7.0's five new tokens.

### 0.4.17

- `Table` takes `pinFirst` and `pinLast`: the first or last cell of each row stays in view as the table scrolls
  sideways, opaque on `--app-surface` with an edge in `--app-border-strong`, and in `Canvas` and `CanvasText` under
  forced colours.
- A row is a link or a button when a cell holds an `<a>` or `<button>` marked `data-row-action`, such as a router's
  own anchor component: a click elsewhere on the row is forwarded to it with its modifier keys, unless it was on
  another control, inside a `[popover]` such as a row's `Menu`, or ended a text selection. Only such a row gets the
  pointer and a hover fill; the keyboard and a screen reader meet only the element.
- `TableGroup` puts rows under a heading: its own `<tbody>`, headed by a `<th scope="rowgroup">` spanning every column
  the table's head holds, counted from its cells and their `colSpan`. The heading's words stay in view on a sideways
  scroll. Rows beside a group sit in a `<tbody>` of their own, and a table with no group keeps its one `<tbody>`.
- The optional props of `Table`, `Tr`, `Th` and `Td` accept `undefined` under `exactOptionalPropertyTypes`.

### 0.4.16

- A compact `Button` or `IconButton` is 28px tall at any `--app-control-text`, its padding worked out from the line,
  where it was 28px only at 16px text; a compact `Button` is at any `--app-control-line-height` too.

### 0.4.15

- `MenuItem` takes a `why`, shown under the label while the item is `disabled`. The item stays the same button as
  either changes, so one that turns unavailable while focused keeps the focus and the arrows, which swapping it for a
  `MenuItemUnavailable` lost.
- `.app-dialog::backdrop` blurs in Safari 17 too, which reads only `-webkit-backdrop-filter`.

### 0.4.14

- `FieldGroup` puts one label, hint and error over several controls, drawn as a field's are and spaced as a field
  wherever a field is. It is a `role="group"` named by its label and described by its note, the error shown instead of
  the hint; each control inside keeps its own name, such as a kit field with `labelHidden`. It lays out nothing: put a
  `Row` or a `Grid` inside.
- The optional props of `Stack`, `Row`, `Grid`, `GridSpan` and `Text` accept `undefined` under
  `exactOptionalPropertyTypes`.

### 0.4.13

- `toast.good`, `toast.warn`, `toast.bad` and `toast.neutral` raise a sentence, shown by `<Toasts />`, mounted once at
  the app's root. The queue is module state, so a call needs no owner and a toast outlives the screen that raised it;
  one raised while no `<Toasts />` is mounted is dropped, and unmounting it drops what it showed. `good` and `neutral`
  leave after 5 s, `warn` and `bad` stay until dismissed, and each has a Dismiss button and its tone's mark from the
  `IconSet`. The toasts sit in the end corner on a `popover="manual"` panel, shown again on each arrival so it is
  topmost, inside one `role="status"` region that stays rendered. While a dialog is open the region moves into the one
  opened last, since a modal dialog makes everything outside it inert, and back to the end of `<body>` when it closes.
  `./testing/polyfills` adds `togglePopover`.
- `Badge` takes `class`, and `variant="solid"`: filled with its tone, or `--app-text-muted` for `neutral`, under
  `--app-text-inverted`, and drawn in `CanvasText` under forced colours.
- `MenuSeparator` draws a line between a `Menu`'s groups of items, and `MenuNotice` a muted sentence that is not an
  item, wrapping at the items' width. The keys pass over both, and a click on either leaves the menu open. The menu is
  described by the notices it holds, through `aria-describedby`, and by nothing when it holds none.

### 0.4.12

- `Toggle` takes `disabled`, and a disabled switch is dimmed with a not-allowed cursor, as a disabled button is.
- `Field`, `Select` and `TextArea` take `labelHidden`: the label still names the control, for a screen reader and for
  `field()` in `./testing`, but is visually hidden and takes no space, for a control under a column heading. A hint
  or an error still shows.
- `Button` and `IconButton` take `size="compact"`, 28px tall at the default text size against 37.2px, for a table row
  or a toolbar. It sets `--app-control-pad-y` on the button, so a compact icon button stays square.
- `hint` and `error` on `Field`, `Select` and `TextArea` accept `undefined` under `exactOptionalPropertyTypes`.

### 0.4.11

- `Stack`, `Row`, `Grid`, `GridSpan` and `Text`, the layout and text primitives, each a class in `kit.css` with its
  modifiers as data attributes, so an app without Solid writes the same markup. `Stack` and `Row` take a `gap` from
  the space scale; `Row` centres its children unless given `align`, and takes `justify`, `wrap` and `inline`. `Grid`
  takes `columns`, 2 to 4, the most it shows: a column never narrows past `--app-grid-column-min`, so a narrow
  container gets fewer with no media query, and `GridSpan` takes a whole row. `Text` takes a `size` from the type
  scale, a `tone` (`muted`, `subtle`, `accent`, `good`, `warn` or `bad`), `weight="medium"`, `mono`, `caps` (upper
  case, spaced and medium weight, for a column heading or a caption), `truncate` and `numeric`. Each takes `as` and
  passes `class` and other attributes through.
- `theme.css` defines tokens 0.6.0's space and type scales and `--app-text-subtle`.

### 0.4.10

- `./testing/polyfills`: the jsdom shims alone, with no `fetch` stub and no `afterEach`, for a suite that keeps spies
  made at module scope. `./testing/setup` imports it, and neither does anything in a test file without a DOM, so the
  setup is safe as a global entry in a suite that mixes the node and jsdom environments.
- Enter in `ColourPicker`'s Hex field no longer submits an enclosing form.

### 0.4.9

- `./core` has the colour maths: `hexToHueSaturation` reads a whole six-digit hex, with or without its `#`, as an HSV
  hue in degrees and a saturation from 0 to 1, its value discarded; `hueSaturationToHex` gives the colour at full value
  as lower-case `#rrggbb`, its hue wrapped and its saturation clamped; `normaliseHex` gives a whole hex as lower-case
  `#rrggbb`, and anything else as `undefined`.
- `ColourPicker` (`label`, `value`, `onValue`, `presets`, `brightness`, `disabled`, `children`): a swatch named by its
  label, its hex read as its description, that opens a panel with a hue and saturation wheel at full value, a Hex
  field, a row of presets, an optional brightness kept apart from the hex, as for an RGB LED, and `children`, the
  caller's action and its error. The wheel is a slider read as "Hue 120°, saturation 80%": the arrows step by 1, or 10
  with Shift, and a drag keeps picking while the pointer is captured. A whole typed hex is emitted in lower case and
  partial text not at all; a `value` that is not a whole hex leaves the last valid colour shown. The brightness dims
  the swatch from a quarter at `min`. Colours are set through the CSSOM, so a strict CSP holds, and the wheel and the
  swatches keep them under forced colours.

### 0.4.8

- The default `copy` glyph is redrawn, as in icons 0.2.2.

### 0.4.7

- `Segmented` lines up with a `Field` in the same row: its label keeps only the field label's margin, and its
  options take the control text size and line height, so they stand as tall as an input.

### 0.4.6

- `Segmented` (`label`, `value`, `options`, `onValue`): one of a few choices side by side, as a radio group named by
  its visible label. An option's `tone` colours it while chosen, so a choice such as HTTP or HTTPS shows which is the
  safe one.
- `CopyButton` takes a `tone`: the button sits in a `Badge` of that tone, for a value in a status colour that copies
  when clicked, such as a URL beside its verdict.

### 0.4.5

- `StatusMark` (`tone`, `label`): a status at a glance, as for a checklist's lines, read as its `label`. Each tone has
  its own glyph on one circle, so a column of them lines up and they differ without colour: a tick for `good`, an
  exclamation for `warn`, a cross for `bad` and a dashed circle with nothing inside for `neutral`, drawn in
  `--app-good`, `--app-warn`, `--app-bad` and `--app-text-muted`. `IconSet` takes them as `good`, `warn`, `bad` and
  `neutral`, optional so an older set still type-checks.

### 0.4.4

- The default glyphs carry no inline style, so they draw under a CSP of `style-src 'self'`: a 2 `stroke-width`
  attribute and the class `ws-icon`, and the scheme picker's sun `ws-icon-sun`. `kit.css` reads `--icon-stroke` and
  `--icon-sun` on them, as before, in an icon button too.

### 0.4.3

- A `Field`, `Select`, `TextArea` or `NothingYet` directly in a `Section`, outside a form, has 1rem below it unless it
  comes last, and a `.app-muted` note there stops at 60ch, as a blurb does.
- A section head's buttons keep their label on one line, so at phone width the title wraps instead.
- A `CopyButton` in a dialog's action row, as in `ShownOnce`, keeps its words on one line.
- A `<pre>` in a `Notice` keeps its line breaks and spacing, in monospace, so a parse error's caret lines up.

### 0.4.2

- `ShownOnce` (`label`, `value`, `note`, `onDone`), for a value shown only once, inside an `undismissible` `Dialog`:
  the value in a read-only monospace `Field`, selected on focus, with `note` as its hint ("This is shown once. Copy it
  now: it can't be shown again." by default), and an action row with a `CopyButton` and Done, which calls `onDone`.
- `Progress` (`label`, `value`, `max`, 1 by default, and `eta` in seconds): a native `<progress>` named by its label,
  with the percent done and "about 3m left" through `duration` beside it. With no `value` it is indeterminate, a
  stripe sweeping the track, still under reduced motion. The bar is `--app-accent` on `--app-surface-sunken`, and
  native under forced colours.

### 0.4.1

- The kit loads where `document` exists but `navigator.vendor` does not, as in a test shim.

### 0.4.0

- In WebKit, which matches `:focus-visible` on focus moved by script, the kit tracks the input modality as `<html>`'s
  `data-app-modality`: `keyboard` on a key press other than Escape or a Cmd or Ctrl chord, `pointer` on a pointer
  press. After a pointer press, `--app-focus` is transparent on everything but text fields (inputs other than
  checkboxes, radios, ranges, colours and files, textareas and selects), and a dialog and a `Tick`'s box drop the
  platform's own ring; rings show until then, and forced colours keep theirs. Other engines are left to their own
  heuristic.
- `SearchInput`'s box has `appearance: none`, native again under forced colours, so it is a `Field`'s height in WebKit.
- A disabled `.app-menu__item` is dimmed as an `aria-disabled` one is, in forced colours too.
- Escape in a `SearchInput` with a value clears it, through `onValue("")`. In an empty one inside an open `<dialog>`,
  it sends the dialog a cancelable `cancel` and closes it unless that is prevented, since WebKit keeps the Escape.
- Buttons and fields read their padding and font size from `--app-control-pad-y`, `--app-control-pad-x` (a field's
  inline padding; a button's is 0.25rem more) and `--app-control-text`, so an app can make its controls denser. The
  defaults keep today's 37.2px; `0.375rem`, `0.5rem` and `0.8125rem` give 29.6px. Needs tokens 0.5.0.
- A disabled primary button's text is `--app-accent-disabled-contrast`, the accent's contrast by default.
- `TextArea` takes `variant="prose"`: written words in the body font, with no minimum height.
- `Button` takes `tone="link"`: underlined, in the text colour and the line's own font, for an action inside prose.
- `Dialog` takes `class`; `closeButton`, a labelled `IconButton` drawn with `IconSet`'s `clear`, an icon button's size
  at the current density, last in the dialog so it never takes the opening focus, disabled while `pending`; and
  `undismissible`, for a first run or a busy wait: Escape and the platform's own close leave it open, no close button
  shows, and `onClose` is optional.
- `DialogActions` takes `status`, a polite live region left of the buttons ("1 of 2 selected"), and without `confirm`
  its one button reads Close, in the default tone where Cancel is plain.
- `Popover` takes `aria-label`.
- A `Tab`'s `label` may be a render, for an icon or a count: it is called twice, once drawn and once hidden and bold
  to hold the selected width, as `data-label` does for words.
- `Menu` takes `tone`, its trigger's `Button` tone, `plain` by default; a plain or default trigger is drawn pressed
  while open, and only a plain one keeps the tight padding.
- ArrowDown on a `Menu`'s trigger opens it, as a click does, focusing its current item, else its checked
  `MenuItemRadio`, else its first.
- `MenuItemCheckbox` and `MenuItemRadio` take `checked`, said with `aria-checked` and marked by `IconSet`'s new
  optional `check`, the icons' `check` by default. Choosing a `MenuItemRadio` closes the menu, as a `MenuItem` does;
  choosing a `MenuItemCheckbox` leaves it open, so several can be ticked, and focuses it, as WebKit does not.
- `Menu` takes `align`, `start` or `end` (the default), the trigger's edge the panel lines up with.
- An open `Menu` or `Popover` closes on a scroll of the document or of an element around its trigger or anchor, and
  no longer on a scroll elsewhere, such as a strip beside it.
- `Tick` has no `<p>` around it: its root is its `<label>`, an inline grid, so it can sit in a line or a flex row.
- `.app-field` has no margin of its own; its container spaces it. `Form`'s `<form>`, now `.app-form`, and a
  `Confirm`, now `.app-confirm`, and its body keep the 1rem below a field directly inside them; a `Dialog`'s own
  layout spaces the fields in it.

Migrating from 0.3:

- A `Tick` that stood on its own line needs a block around it, such as the `<p>` it had.
- A field outside a `Form` or a `Confirm`, in an app's own `<form>`, a `Dialog`, a section or a toolbar, has lost its
  1rem below: space it from the container, and drop any `margin: 0` written to undo the old margin.
- `DialogProps` is a type union on `undismissible`, not an interface: extend it with `&`, and its `onClose` may be
  absent. `ButtonTone` gains `link`, and a `Tab`'s `label` may be a render, so code that reads either exhaustively
  or as a string handles them.
- `Menu`'s trigger padding is `.app-btn--plain.app-menu__trigger`'s, for a plain trigger only, and its open look
  skips primary, danger and link triggers; a rule that overrode `.app-menu__trigger` may need the same selectors.
- In WebKit, an app that hides focus rings after a pointer press itself can drop that: the kit's `data-app-modality`
  makes `--app-focus` transparent then. A ring the app draws without `--app-focus` is left showing.
- An app that handles Escape in a `SearchInput`, to clear it or to close the dialog around it, drops that: the kit now
  does both, and the app's handler would act on the same key press.
- `theme.css` defines tokens 0.5.0's four new tokens; an app that builds its theme from `@wired-square/tokens` takes
  0.5.0 with this release.

### 0.3.7

- The default glyphs other than `NothingYet`'s picture are written from `@wired-square/icons`' sources, which kit does
  not depend on. `Menu`'s default trigger is now an svg of three dots in place of the text "⋮", sized 1em and as
  tall as a line of text. The glyphs are redrawn: `copy` on a 24 grid with stroke 2, its back square cut behind the
  front, `chevron`, `clear`, `more` and `schemeSystem` in the set's own proportions, and `schemeLight` and
  `schemeDark` take the set's `sun` and `moon`. Each reads `--icon-stroke` for its width, 2 by default.

### 0.3.6

- `theme.css` defines tokens 0.4.0's ten canvas tokens, which `@wired-square/canvas` draws with.

### 0.3.5

- `theme.css` defines tokens 0.3.0's nine serial console tokens, which `@wired-square/appliance-ui`'s
  `SerialConsole` draws with.
- A table's scroller is positioned, so a `Th unseen` label stays inside it rather than widening
  the page.

### 0.3.4

- `count` takes an irregular plural: `count(2, "person", "people")`.
- `size` dashes a missing size, as `num` does, and shows GiB from 1024 MiB.
- `day` shows a date-only `YYYY-MM-DD` as written, where it had read as UTC midnight and shown the day before west
  of UTC.

### 0.3.3

- An opened `Menu` focuses its `current` item, and its first item when none is current.
- `Menu` takes `chevron`: `IconSet`'s `chevron` after the trigger's face, out of its name, and turned while the menu
  is open. `KitIcons.chevron` is optional, so a full set written before it still type-checks; without one the kit's
  downward chevron is drawn.

### 0.3.2

- `MenuItem` takes `current`: `aria-current="page"` on the item, drawn bold as a selected `PopoverOption` is, and
  in `Highlight` under forced colours.

### 0.3.1

- `theme.css` defines tokens 0.2.0's six appliance tokens, which `@wired-square/appliance-ui` draws with.

### 0.3.0

- Under forced colours, a selected tab, filter or pill and a selected `PopoverOption` take `Highlight` rather than
  bold alone, and unselected tabs lose the underline forced colours gave every tab. A disabled field and an
  `aria-disabled` button or `MenuItem` read in `GrayText`, and `FeedStatus`'s dot stays drawn.
- `CopyButton` announces "Copied" through a polite status region beside the button. The glyph is hidden from the
  button's name, which no longer changes when it copies. While it shows, "Copied" appears twice in the text, so a
  test should find it by the `status` role rather than by text.
- A hovered danger button keeps its red background; the generic hover rule had replaced it.
- `createFlash(ms = 2000)` returns `[on, flashAfter]`: `on` turns true for `ms` once the promise given to
  `flashAfter` resolves, and a second flash restarts the timer. `flashAfter` hands back the promise's value or
  rejection, and a rejection leaves `on` off. `CopyButton` is built on it.
- `SearchInput` (`label`, `value`, `onValue`): a search box with autocorrect, autocapitalise and spellcheck off, and a
  Clear button while it holds an editable value, which empties it and returns focus to the box. Its glyph is `IconSet`'s `clear`.

### 0.2.0

- `Confirm` takes a `reason` (`{ label, placeholder? }`): a required field, with Confirm disabled until it is non-blank
  and `act` given it trimmed. `tone` is `danger` by default, or `primary`. Cancel stays disabled while it acts.
- `Popover` and `PopoverOption`: a panel pinned to any element on `popover="manual"`, closed by a press outside,
  Escape, a scroll outside or a resize, and taking focus only with `focusFirstItem`. `placePopover` is the one
  placement rule, and `Menu` now follows it, capping its height and keeping inside both edges. `MenuItem` takes
  `danger` and `disabled`. Escape closes a `Menu` without reaching a dialog around it, and closing one returns
  focus to its trigger. `testing/setup` shims `showPopover`. The `popover` attribute sets a WebKit 17 floor.
- `createSelection(visible, keyOf, resetOn)`, and `Tick`'s `mixed` for a select-all over part of it.
- `CopyButton`, with a `write` seam (default `navigator.clipboard.writeText`) and `IconSet`'s `copy` glyph.
- Times in three modes: `DateMode`, `formatWhen(at, mode, { locale, now, relative })`, and `DateModes` around the app
  with `DateModeToggle`, `When` and `useDateModes()` below it.
- `createAction`'s `succeed(sentence)` and `succeeded()`: a success sentence, for four seconds or until the next run.
- `ScreenBoundary`'s `pathname` is optional.
- `formatWhen`, `DateMode` and `placePopover` are in `@wired-square/kit/core` too.

### 0.1.0

The component kit from a prior appliance, as its own package.

- Components: `Badge`, `Button`, `IconButton`, `Confirm`, `Dialog`, `Field`, `Form`, `Loaded`, `Menu`, `Notice`,
  `PendingChange`, `PickFile`, `Pulse`, `FeedStatus`, `SchemePicker`, `ScreenBoundary`, `Section`, `Select`, `Table`,
  `Tabs`, `TextArea`, `Tick`, `Toggle`, `Views`, `NothingYet` and `Warnings`, with `createAction`,
  `createPagedList`, `keyedRows`, `latched`, `unchanged` and the formatters.
- `theme.css` (the `--app-*` tokens) and `kit.css` (the components' styles, in the `kit` cascade layer), imported by
  the app rather than by each component.
- `Refusal`, `refusalMessage` and `unanswered`: the error seam, in place of a transport's error class.
- `Pending<T>`, `Rollback`, `Warning`, `WarningScope` and `SettledBy`, declared by hand.
- `storedScheme(fallback)`, `applyScheme`, `chooseScheme`, `SCHEME_KEY`, and `SchemePicker`'s `choices`.
- `IconSet` and `KitIcons`, for the glyphs the kit draws.
- `applyTheme(tokens, darkTokens?)`, for token values applied at runtime.
- `@wired-square/kit/testing` (`mount`, `unmountAll`, `button`, `field`, `type`, `text`) and
  `@wired-square/kit/testing/setup` for vitest with jsdom; `mount`'s `around` goes outside a caller's `wrap`.
- `@wired-square/kit/core`: the modules with no JSX, compiled to JavaScript for plain node.

## `@wired-square/tokens`

### 0.8.0

Two tokens for `@wired-square/kit` 0.4.30's `BatteryGauge`, light values only, so its mark is white with a dark edge in
either scheme: `--app-gauge-mark` and `--app-gauge-mark-edge`. 85 tokens in all.

### 0.7.0

Five tokens for `@wired-square/kit` 0.4.18, light values only. 83 tokens in all.

- `--app-caps-tracking`, `0.06em`, the letter-spacing of upper-case text.
- Two steps above `xl` on the type scale: `--app-font-size-2xl` `1.0625rem` with `--app-line-height-2xl` `1.5rem`,
  and `--app-font-size-3xl` `1.25rem` with `--app-line-height-3xl` `1.75rem`.

### 0.6.0

Seventeen tokens for `@wired-square/kit` 0.4.11's layout and text primitives. `--app-text-subtle`, with light and dark
values, is the quietest text, below `--app-text-muted` and still 4.5:1 on `--app-bg` and `--app-surface` in either
scheme. The rest have light values only: the space scale `--app-space-xs` to `-xl` (0.25rem to 1.25rem), the type
scale `--app-font-size-xs` to `-xl` (0.6875rem to 0.9375rem) each with its `--app-line-height-*`, and
`--app-grid-column-min`, the narrowest a grid column gets. 78 tokens in all.

### 0.5.0

Four tokens for `@wired-square/kit` 0.4.0, light values only: `--app-control-pad-y`, `--app-control-pad-x` and
`--app-control-text`, a control's padding and font size, and `--app-accent-disabled-contrast`, the text on a disabled
primary button. 61 tokens in all.

### 0.4.0

Ten tokens for `@wired-square/canvas`, each defaulting to an existing token, so they follow the scheme with light
values only: `--app-canvas-bg`, `--app-canvas-dot` (the dot grid), `--app-canvas-connection` (the line drawn while
connecting), `--app-canvas-chrome`, `-chrome-text`, `-chrome-hover` and `-chrome-border` (the controls and the
minimap's frame), and `--app-canvas-minimap-node`, `-minimap-mask` and `-minimap-view`. 57 tokens in all.

### 0.3.0

Nine tokens for `@wired-square/appliance-ui`'s serial console, with light and dark values: `--app-console-ansi-4`,
`-5` and `-6`, ANSI blue, magenta and cyan, which no status token stands for, and `--app-console-writer-0` to `-5`,
the colour each writer's input is drawn in. 47 tokens in all.

### 0.2.0

Six tokens for `@wired-square/appliance-ui`, with light values only: `--app-hostname` and `--app-hostname-contrast`
(the pill naming the box), `--app-qr-dark` and `--app-qr-light` (fixed, so a QR code is dark on light in either
scheme), and `--app-logo-size` and `--app-logo-size-welcome`. 38 tokens in all.

### 0.1.0

The kit's 32 `--app-*` tokens as data: `light`, `dark`, the `TokenName` and `Tokens` types for `satisfies`, and
`groups`, with each token's group and note. `@wired-square/tokens/tokens.json` holds the same values as
`{ "--app-x": { "light": "…", "dark"?: "…" } }`. No dependencies and no peers.

## `@wired-square/mcp-bridge`

### 0.1.0

The page half of wslib-mcp 0.1.1's `dom` and `tauri-bridge` features, as its own package, with behaviour and export
names unchanged.

- `@wired-square/mcp-bridge/dom-ops`: `domOps`, `DomOp`, `DOM_OPS`, `runDomOp`, `rectInViewport`,
  `clippingAncestor` and `describe`. Importing it starts capturing the console.
- `@wired-square/mcp-bridge/tauri-bridge`: `startHarnessBridge`, `answer`, `HarnessArgs`, `HarnessRequest`,
  `HarnessReply` and `AppOps`.
- The contract as data: `DOM_OP_CLASS` (`DomOpClass`, `read` or `drive` for each op), `REQUEST_EVENT`
  (`harness:request`) and `REPLY_EVENT` (`harness:reply`).
- No dependencies; `@tauri-apps/api` 2 is an optional peer, for `./tauri-bridge`.

## `@wired-square/appliance-types`

### 0.1.5

Generated from `wslib-appliance-types-v0.1.7`. `Chosen` gains the optional `items`, the items chosen within a section in
`app`, where a chosen section missing from it restores all of its items. `Inspection` gains `items`, each section's
`SectionItem`s (`name` and `label`) a restore may choose among.

### 0.1.4

Generated from `wslib-appliance-types-v0.1.6`. `AppManifest` gains the optional `min_applianceos`, the oldest
ApplianceOS release that runs the app as `MAJOR.MINOR.PATCH`.

### 0.1.3

Generated from `wslib-appliance-types-v0.1.5`. `AppManifest` gains the optional `options`, a list of `AppOption`
(`name`, `kind`, an `AppOptionKind`, and the optional `required`, `default`, a `JsonValue`, `label` and `description`),
and `CheckedOptions` (`values`, a map of `JsonValue` by option name, `missing` and `dropped`) is new.

### 0.1.2

Generated from `wslib-appliance-types-v0.1.3`. `EnabledChange` gains the optional `proof`, a `FactorProof`, and
`AppRoleChange` (`role`, a `Role` or `null`, and the optional `proof`) is new.

### 0.1.1

Generated from `wslib-appliance-types-v0.1.2`. `AppManifest` gains the optional `devices`, a list of `AppDevice`
(`class`, a `DeviceClass`, and for a USB class the optional `vids`, a list of `UsbVendorId`).

### 0.1.0

The appliance's wire types and limits, generated by ts-rs from wslib-rs's `wslib-appliance-types-v0.1.0`. Every type
and `constants` are exported from the root. No dependencies and no peers.

## `@wired-square/appliance-ui`

### 0.14.4

- A glyph in `.app-glyph` is stroked by `--icon-stroke` as a kit glyph is, without `@wired-square/icons`' `icons.css`.

### 0.14.3

- `NewPassword` refuses a password shorter than `MIN_PASSWORD_LEN` in the form: `ready` stays false and the first field
  says so, so no proof is asked for a password the daemon would refuse. `createNewPassword(min)` takes the minimum,
  counted in code points; a backup's passphrase passes `MIN_PASSPHRASE_LEN`.

### 0.14.2

- `PinConfirmBody` (`peer`, `authoritiesAt`): the body of `PinnedCertificates`' pin Confirm, exported so a product
  confirming a pin elsewhere shows the same. `authoritiesAt` names where the authority would be installed instead, and
  is "Trusted authorities" by default. Frozen, as `CertificateDetails` is.

### 0.14.1

- `SerialConsole` says why a port isn't open: while the back end is retrying the open or the device isn't attached,
  the status shows its message after the label ("Can't open the port, retrying: open /dev/ttyACM0: …") in
  `--app-bad`, and "Finding the port" and "Opening the port" are `--app-warn`. Only "Reading" is `--app-good`; every
  state was before.

### 0.14.0

- `accountView(role, view)` names the view `AccountSettings` shows `role` for the routed `view`: `passkeys`,
  `password` or `two-step` as given, and otherwise `accounts` for an admin or above and `passkeys` for anybody else,
  so a host can write the canonical address without restating the rule.

### 0.13.0

- Breaking: `FactorProofField`, `createFactorProof`, their types `FactorProofState` and `ProofWay`, `PasswordAgain`,
  `PasswordAgainProps` and `reauthentication` are no longer exported. Ask for the proof with `withProof` in place of
  `FactorProofField` and `createFactorProof`, and with `withPassword` in place of `PasswordAgain` and
  `reauthentication`.
- `Proved` (`title`, `verb`, `act(proof)`, `tone`, `disabled`, `onClose`, `children`): a confirm dialog whose button
  asks the proof through `withProof` over it and hands it to `act`. It stays open on a cancelled proof, shows any other
  refusal, and closes once `act` is done. `tone` is `primary` by default; Accounts' reset and passkey removal pass
  `danger`.
- `./testing/proof`: `proofAsked()` reads the open ask's `ProofAsk`, `answerProof(proof)` hands a proof to its `send`
  as the dialog would, rejecting with a refused proof and leaving the ask open, and `cancelProof()` closes it. It needs
  no vitest, jsdom or DOM, so a `node --test` runner can use it, and a `ProofHost` mounted, as in the app.
- `wordmark`, `(name) => JSX.Element`, on `Shell` and `Chrome` draws the app's name in the masthead, the switcher and
  the signed-out screens, as plain text without it; accessible names stay text. `Chrome` takes `Shell`'s unless given
  its own. The README says an app's dark accent goes in the branding's `tokens_dark` too.
- Take and Schedule ask for the passphrase twice, and refuse one shorter than `MIN_PASSPHRASE_LEN` or typed
  differently again before the proof is asked, rather than after it. `NewPassword` takes `passphrase`, which sets the
  minimum and `data-1p-ignore` on both fields, and `optional`; `createNewPassword` gains `clear`.

### 0.12.0

- `withProof({ for }, send)` asks the signed-in account's proof in a dialog of its own, offering what
  `FactorProofField` offers, and hands it to `send`, which builds the request. It resolves to what `send` resolves to,
  or `undefined` when cancelled. `withPassword` does the same for a `reauthenticate` route, with the password or a
  passkey. `for` titles the dialog; `about`, `verb` and `tone` are optional. A passkey is asked for when the dialog is
  sent.
- The dialog stays open on a refused proof, its sentence beside the field and the field cleared: a body marked
  `"proof": "refused"`, a `clock_skew`, a 429 with `retry_after`, or a 403 with one of today's reauth sentences or
  `STALE_PROOF`. Any other refusal closes it and rejects. `ApiError.body` keeps the refusal's `ApiErrorBody`.
- `ProofHost` renders the dialog; `Shell` mounts one, and a client with only `SessionProvider` mounts its own. A proof
  asked with no host throws, and a second while one is open is refused. The testing `mount` includes one.
- Backup's Take, Restore and Schedule, Accounts, your own password, 2FA and Add a passkey ask through `withProof` once
  the form is sent; a form keeps no proof field. Add a passkey whose options have expired asks for the proof again
  rather than refusing.
- The "Prove it is you with" line keeps the form's gap above it.
- `FactorProofField`, `createFactorProof`, `PasswordAgain` and `reauthentication` stay exported for now.

### 0.11.0

- `useRefresh` stops its timer while the tab is hidden, and on being shown reads once and starts it again. A screen
  mounted in a hidden tab starts it when the tab is shown.
- `upload<T>(path, file, onProgress, init?)` sends a `Blob` as the body through XHR, so the browser streams it, and
  reports `(sent, total)` as it goes. `init` takes `method` (`POST` by default), `headers` and `signal`. It carries the
  session as `api` does and resolves or refuses as `api` does. It has no overall deadline: it fails as unanswered
  after ten minutes with no bytes sent, or with the body sent and no answer begun, or on a network error. Its
  `signal` rejects it with the signal's reason.

### 0.10.1

- A backup's passphrase fields carry `data-1p-ignore`, and a proof's code field takes at most six digits
  (`maxLength`, `pattern="[0-9]*"`; a recovery code is not held to them), so a password manager's one-time code fills
  the code field alone.

### 0.10.0

- The first-run restore checks the file through `POST /api/onboarding/inspect` (`OpenBundle`, answered `Inspection`)
  before its ticks, as the signed-in restore does: it shows the inspection's warnings above them and passes its
  `blocked` and `items` to them, then restores with the passphrase already entered. It needs a daemon that serves
  that route.

### 0.9.1

- `SerialConsole` asks `GET /api/session` before each redial. A 401 or 403, or a redial refused although the session
  holds, ends `unreachable` rather than redialling every 15 s; no answer or a 5xx waits and asks again. A hidden tab
  doesn't redial until it is shown.

### 0.9.0

- The signed-in restore offers a tick per item a section lists (`Inspection.items`), beneath the section's, and sends
  `items` only for a section chosen in part; a section with every item cleared is left out. The appliance-types peer
  is `^0.1.5`.

### 0.8.0

- Accounts asks for the acting administrator's proof before Disable…, Enable…, Delete… and a role in an app's column:
  `{ enabled, proof }` (`EnabledChange`), the proof as the `DELETE` body, and `{ role, proof }` (`AppRoleChange`). The
  app's select shows the role held until the change lands. The appliance-types peer is `^0.1.2`.

### 0.7.1

- The source typechecks under TypeScript 7, where a `Uint8Array` over an `ArrayBufferLike` is no longer a `BufferSource`.

### 0.7.0

- `carrySession(store)` sends the session's second secret, which `store` (`SessionStore`: `read` and `keep`) holds,
  beside the cookie on every request to the page base's `api/` and `ws/`: in the `appliance-session` header
  (`SESSION_HEADER`) from `api`, `download`, a feed's status check and `Chrome`'s switcher, and in the
  `appliance_session` query parameter (`SESSION_QUERY`) from a feed's `EventSource` and `SerialConsole`'s socket,
  read again at each reconnect. A secret handed back in that header is kept, and a 401 without one forgets it.
  `withSession(url)` adds the parameter to an `EventSource`, a socket or a link of the app's own. With no store, no
  request changes.
- A scheduled backup's file is a link-styled button that fetches it through `download`, its refusal said above the
  list, rather than a plain link.

### 0.6.0

- Needs kit 0.4.0 (the peer range is `^0.4.0`): each restore and backup `Tick` sits in a `<p>` of its own, and the log's controls space themselves
  rather than leaning on a field's margin.

### 0.5.0

- `SerialConsole` takes `viaLabel(via)`, the word the attached list shows in brackets for someone not on this box,
  "relayed" by default.
- `SerialConsole` takes `watchOnlyReason`, why a session may watch but not type, in its read-only line and its
  `not_permitted` refusal; "this session can watch but not type" by default.
- Given a port, `SerialConsole` takes `onBaud(baud)`, told each baud the viewer picks, and follows `baud` when it
  changes, reopening at it; the two keep the baud with the host, such as in the URL.

### 0.4.2

- At an app's root rendered without its trailing slash, `Chrome`'s switcher marks that app as current, not the
  console, so choosing the console loads it.

### 0.4.1

- `SerialConsole` is open once the back end attaches it, not when the socket opens. A console it refuses before
  attaching, on first opening or on reconnecting, is not dialled again: it shows the back end's message, if any,
  with Try again. `LinkState`'s `unreachable` carries that `message`.

### 0.4.0

- `SerialConsole`: a shared console on the app's `/ws/serial`, given its `url`, or a `port` (`ConsolePort`: `path`
  and `serialNumber`) and an optional `baud`, with a `label`. Given a port it offers the bauds, 115200 by default and
  74880 for an ESP32's boot ROM, and a new baud reopens it; the first to open a port sets its baud, so the heading
  names the port's baud once the back end says it, and the requested one until then. `readOnly` keeps it from
  typing, and `warning` is a short caution shown above it.
- Input is off until the viewer chooses Type, in each console and for that page only, and only while the session may
  write; Stop typing turns it off again, and is held while the port is paused. Keys are sent as a terminal sends
  them, Tab and Escape included, and a paste whole; Shift+Tab is never sent, and leaves the console. With input off,
  no key is taken from the page. Everyone attached sees each write, drawn in its writer's colour
  where the device echoes it, and as a marker naming the writer, never the bytes, where it does not; the device's
  output after a marker starts a new line. The attached are listed.
- The link and the port's state show inline. A console that drops reconnects, waiting up to 15 seconds, and marks
  where it did in the scrollback; one that never opened offers to try again. While the port is paused, as for a
  flash, the console stays attached and refuses input rather than queueing it.
- A refusal is said in one line under the scrollback, in plain words for its reason (paused, nothing reading the
  port, or watch only) with any detail from the back end beside it, and clears when the viewer next sends or the
  console reconnects.
- The wire types are generated from the back end's `wslib-serial-console` crate, by
  `scripts/serial-console-sync.mjs`.
- The scrollback's height follows the viewport's, between 8rem and 22rem, so the console fits in a dialog.
- ANSI blue, magenta and cyan are drawn in their own colours, not the accent.
- `applianceProxy` proxies `/ws` too, with its sockets.
- The kit peer is now ^0.3.5, for the console's tokens.

### 0.3.1

- The switcher's button and the folded account menu draw `Menu`'s `chevron` in place of the switcher's own, so the
  kit peer is now ^0.3.3.
- The product's `controls` and the account sit in `.app-masthead__tools`, which never wraps, so the account keeps to
  the controls' row and the inline account is never split. With no `controls`, the hostname joins the tools instead.
  As the window widens, the bar never gains a row.
- `Hostname` draws a dotted name as its first label over the rest of the domain, smaller and lighter, in a chip with
  a smaller radius, in the masthead and on the signed-out screens alike. Only the domain line shortens, to an
  ellipsis. A name with no dot, or an IP literal, stays one line. Screen readers hear "This box:" and the whole name
  as one string, and the chip carries it as a `title`.
- The account folds into its menu below 63rem rather than 40rem, and the menu's face is the username alone, cut short
  with an ellipsis on a row too narrow for it. Its name still says the username and the role.

### 0.3.0

- The masthead's brand, logo, name and maker, is the app switcher's button wherever `GET /api/switcher` gives at
  least one link, so an app installed later is offered without a reload. It keeps the brand's look, with a chevron,
  and is named `"<app name>, <maker>, switch app"`. The separate menu beside the hostname is gone. With no links the
  brand is the plain block it was, and the app name is no longer an `h1` while it is the button.
- Each item shows its app's logo, `<href>api/branding/logo`, beside the name, with the space kept where it does not
  load.
- `/api/switcher` is asked again each time the menu opens. Links that have not changed keep their items, so the focus
  the menu puts on the first stays there.
- The account folds into its menu below 40rem with or without a switcher; the 56rem rule is gone.

### 0.2.0

- `Chrome` has an app switcher: it reads `GET /api/switcher` (`AppLink[]`) once on mount, from the origin root rather
  than `document.baseURI`, so an app served under `/apps/<name>/` asks the console. Given two or more links it shows
  a `Menu` beside the hostname, named for the current app, the one whose `href` is the longest prefix of
  `location.pathname`, and marked current in the list. Choosing another is a full-page load of its `href`.
- The request is a plain `fetch`, not `api`: any failure, a 401 or a body that is not a list included, shows no
  switcher and leaves the masthead as it was, with no notice and no `onUnauthenticated` call.
- With a switcher in the bar, the account folds into its menu below 56rem rather than 40rem. The current app is a
  `current` `MenuItem`, so the kit peer is now ^0.3.2.

### 0.1.0

The appliance's browser half, which until 0.17.x was installed from git. Every name not listed below keeps its name
and entry point.

- `theme.css` is gone: its six tokens are tokens 0.2.0's, and `@wired-square/kit/theme.css` 0.3.1 defines them.
- Wire types and limits come from `@wired-square/appliance-types`, and `.` does not re-export them.
- `applianceVite` no longer adds Solid's plugin, `optimizeDeps.exclude` or `resolve.dedupe`; the app passes the
  plugin: `applianceVite({ plugins: [solid()] })`, so it now depends on `vite-plugin-solid` ^2.11.10 itself. `./vite`
  is compiled to `dist/`, with its own types.
- A lockfile from the git install still holds `@wired-square/appliance-ui@0.17.x`, and npm fails with
  `ERESOLVE` against the kit 0.3.1 peer until it goes. Delete its `node_modules/@wired-square/appliance-ui` entry
  from `package-lock.json` (or `npm uninstall @wired-square/appliance-ui` first), then install.
- The components no longer import their own CSS. The app imports, in order, `@wired-square/kit/theme.css`, its own
  token overrides, `@wired-square/kit/kit.css`, `@wired-square/appliance-ui/shell.css` (if it mounts `Shell` or
  `Chrome`) and the new `@wired-square/appliance-ui/appliance.css`.
- Ships TSX behind the `solid` condition. Peers, which the app installs each itself: `@wired-square/kit` ^0.3.1,
  `@wired-square/appliance-types` ^0.1.0, `solid-js` ^1.9.11, and `vite` ^8.0.0, optional, for `./vite`. `uqr`
  ^0.1.3 is its one dependency.

Moved names:

- From `@wired-square/appliance-ui` to `@wired-square/appliance-types`, the wire types: `AboutView`,
  `AddressConfig`, `ApiErrorBody`, `AppArch`, `AppCapability`, `AppHealth`, `AppImage`, `AppListener`,
  `AppManifest`, `AppNetwork`, `AppRole`, `AppSockets`, `AppVolume`, `AssertionCredential`, `AssertionResponse`,
  `AttestationResponse`, `AuditRecord`, `AuthenticatorSelection`, `Availability`, `BackupFile`, `BackupSchedule`,
  `BackupState`, `Branding`, `BrandingView`, `BundleHeader`, `CaCertificate`, `Caller`, `CertificateReport`,
  `CertificateView`, `Chosen`, `ClockSkew`, `ClockView`, `Contains`, `CreationOptions`, `CredentialDescriptor`,
  `CredentialParameters`, `EnabledChange`, `Enrolled`, `EnrolmentConfirm`, `Fact`, `FactorProof`,
  `FirstAccountBody`, `Inspection`, `InspectPeer`, `JsonValue`, `ListedUser`, `ListenerProtocol`, `LocalIdentity`,
  `LogLevel`, `LogRecord`, `LogSnapshot`, `NewUser`, `Ntp`, `Onboarding`, `OpenBundle`, `Page`, `PasskeyHost`,
  `PasskeyRegistration`, `PasskeyRename`, `PasskeyView`, `PasswordChange`, `PasswordReset`, `Peer`, `Pending`,
  `PendingEnrolment`, `PendingState`, `PinPeer`, `Reauthentication`, `RecoveryCodes`, `RegistrationCredential`,
  `RelyingPartyEntity`, `RequestOptions`, `ResetReport`, `RestoreBundle`, `RestoreReport`, `RestoreUnclaimed`,
  `Role`, `RoleChange`, `Rollback`, `ScheduleUpdate`, `ScheduleView`, `SecondStep`, `SettledBy`, `SignInBody`,
  `SignInCode`, `SignInMethod`, `Subsystem`, `TakeBackup`, `ThemeTokens`, `TotpConfirm`, `TotpEnrolment`,
  `TotpView`, `TrustedCa`, `TrustedCert`, `User`, `UserEntity`, `Warning` and `WarningScope`. The kit keeps its own
  `Pending`, `Rollback`, `SettledBy`, `Warning` and `WarningScope`, of the same shape, for its components; an
  appliance imports them from `@wired-square/appliance-types`.
- From `@wired-square/appliance-ui` to `@wired-square/appliance-types`, the constants: `TOKEN_PREFIX`, `MAX_TOKENS`,
  `MAX_VALUE_LEN`, `ROLE_LADDER`, `MIN_PASSWORD_LEN`, `MAX_PASSWORD_BYTES`, `MAX_USERNAME_LEN`,
  `MAX_PASSKEY_NAME_LEN`, `STALE_PROOF`, `MAX_AUDIT_PAGE`, `MAX_PEM_LEN`, `MAX_BUNDLE_LEN`, `MIN_PASSPHRASE_LEN`,
  `MIN_EVERY_HOURS`, `MAX_EVERY_HOURS`, `MIN_KEEP`, `MAX_KEEP`, `LOG_RING`, `LOG_LEVELS` and `FEED_HEARTBEAT_S`.
- From `@wired-square/appliance-ui` to `@wired-square/kit` (or `/core`): `Refusal` and `refusalMessage`.

## `@wired-square/canvas`

### 0.2.0

- Ports: an element in a node with `data-canvas-port="<id>"`, on the side its `data-canvas-side` names or else its
  node's side nearest it. A press on one starts a connection, as on `canvas-source`. A drop on another node's port,
  even where it stands out of the node, reports that port, and a drop elsewhere on a node reports none.
  `onConnect` takes a third argument, `{ sourcePort, targetPort }`, each `undefined` for a node-level end.
- `isValidConnection(source, sourcePort, target, targetPort)`: a refused drop is not reported. While a connection is
  drawn, the port or node under it wears `is-valid-target` or `is-invalid-target`, outlined in `--app-good` or
  `--app-bad`.
- `CanvasEdge` takes `sourcePort` and `targetPort`, and its `EdgeGeometry` then carries each port's anchor,
  `{ x, y, side }` in canvas coordinates at the middle of the port's outer side, once the port is measured. Ports are
  measured when their node mounts, resizes or its content changes, and when a connection starts; `offset` is the seam for a port's place in its node.
  An edge without ports is drawn as before.
- `data-canvas-port-kind="in"` or `"out"` on a port: a connection is reported with its `out` end, or the far end
  from an `in` port, as the source, whichever end it was drawn from. Two ports of the same kind never connect, are
  marked invalid, and are not put to `isValidConnection`.
- `connectionRadius`, in screen pixels: a connection's end that near a port lands on the nearest one, and the
  validity marks follow it. 0 by default, a hit as before.
- `bezierPath(source, target, curvature = 0.25)` from `./core`: an SVG path between two anchors whose ends leave
  along their sides, the curve React Flow draws.
- The line drawn from a port is `bezierPath` to the pointer, or to the port it would land on. From a
  `canvas-source` it stays straight.
- A `fitView` that animates while its nodes are measured lands on their measured bounds, and settles the same
  promise. It had framed a node just added at `unmeasuredSize`, clipping one taller.
- The fit at mount, without a `viewport`, refits as the canvas resizes and its nodes are measured, until the canvas
  is pressed or the camera moved.
- `fitPadding`: the padding of the mount fit, the Fit control and a `fitView` given none, read when each fit runs; 0.1 by default.
- `onEdgeClick(edge, event)`, for a click on an edge or its label, not after a drag. Edges take pointer events where
  they are painted; without `onEdgeClick`, a click on one is still a pane click.
- `@wired-square/canvas/react`: `Canvas`, `CanvasPanel`, `CanvasScope` and `useCanvas` for React 19, compiled to
  `dist/`. react and react-dom ^19.0.0 are optional peers beside solid-js.

### 0.1.0

A board canvas: a pannable, zoomable pane of nodes and edges, with a framework-free core and a Solid binding.

- `@wired-square/canvas/core`: `createCanvas(root, options)` and its `CanvasHandle` (`setNodes`, `setEdges`,
  `getNode`, `getNodes`, `getViewport`, `setViewport`, `setCentre`, `fitView`, `screenToCanvas` and
  `destroy`), `floatingAnchors`, and the types. The consumer mounts each node's content and draws each edge; the
  canvas keeps no selection, and reports clicks, hover, drags, connections and moves.
- Only the nodes and edges in view are mounted. Sizes come from a resize observer; `measure`, `observe` and `frame`
  are seams for tests.
- Classes the content wears: `nopan` on what must not pan or start a drag, `nowheel` on what the wheel must not zoom,
  and `canvas-source` on a connection's handle. The canvas wears `is-connecting` while a connection is drawn.
- A dot background, controls and a minimap, as options, and `.app-canvas-panel` for corner panels.
- `Canvas`, `CanvasPanel`, `CanvasScope` and `useCanvas`, as TSX behind the `solid` condition.
- `canvas.css`, in the cascade layer `canvas`. No dependencies; solid-js ^1.9.11 is an optional peer.

## `@wired-square/chart`

### 0.2.2

- A peak mark's box starts at the top of its row, so a capped spike no longer shows through a 1 px gap above it.

### 0.2.1

- A peak's mark is drawn above every series on a box in `--app-surface`, so no line, its own clipped spike's included,
  runs through its digits. The marks move from each `.app-chart-series` group to one `.app-chart-peaks` group, each
  `.app-chart-peak` carrying its series' `data-series`.

### 0.2.0

- `bands`: full-height tints over time ranges, each `{ from, to, colour, opacity? }`, drawn behind the grid and the
  series and clipped to the window. `Band` is exported.
- `yCap`: the y axis tops out at or below it, values above it are clipped, and each run above it is marked "↑" with
  its peak. The readout shows the real values. A cap at or below the axis's bottom is ignored.
- A zero line in `--app-border-strong` whenever zero is inside the y axis, not at its edge.

### 0.1.0

`createChart(container, options)`, a time-series chart drawn as SVG and sized to its container, returning `update`
and `destroy`. Line, area and step series clipped to a window, with gaps at missing values; time ticks stepped on the
local calendar from 5 minutes to 12 months and three to five y ticks; a fixed `yAxisWidth` for stacked charts; a
`now` marker; and a readout of each series' value on hover or tap. Colours
are CSS custom properties: each series names its own, and the axes use the kit's `--app-*` tokens. No dependencies
and no peers.

## `@wired-square/icons`

### 0.6.0

- `house`, `floorplan`, `access-card` and `hvac`, for a building, its plan, its door cards and its heating and cooling;
  `pylon` and `generator`, for the grid connection and backup power.
- `pylon-large`, a second pylon with two arms, for about 40px and up, where `pylon`'s one arm looks bare; `coil`, a run
  of buried pipe, for a ground loop; and `not-equal`.

### 0.5.1

- `bolt-struck` is redrawn with its strike behind the bolt, so the two no longer merge at text size. The bolt stays
  where `bolt` has it.

### 0.5.0

- `circle`, `dot-circle`, `arrow-up-circle`, `play-circle`, `stop-circle`, `question-circle`, `check-square`,
  `slash-square`, `check-double` and `divide`, for marks and states; `swap`, `swap-vertical`, `arrow-down-line`,
  `chevrons-left`, `chevrons-right`, `chevrons-up`, `expand`, `fold` and `unfold`, for moving and resizing; `redo`,
  `undo` mirrored.
- `fast-forward`, `rewind`, `skip-back` and `skip-forward`, for playback; they draw filled too.
- `list`, `list-check`, `list-filter`, `list-plus` and `list-x`; `grid`, `tiles`, `grip`, `window`, `sidebar`,
  `sidebar-close`, `layout`, `sliders`, `bar-chart`, `line-chart`, `workflow`, `shapes`, `text-select`, `target` and
  `crosshair`, for layout, charts and picking things out.
- `page-code`, `page-diff`, `page-down`, `page-plus`, `page-up` and `page-x`, on `page`'s outline; `clipboard-copy`,
  `clipboard-list` and `clipboard-paste`; `archive`, `box-in`, `drive`, `drive-download`, `drive-upload`,
  `database-bolt`, `folder-branch`, `pull-request` and `unlink`, for files, storage and versions.
- `key`, `lifebuoy`, `monitor`, `palette`, `pen-nib`, `radar`, `ruler`, `magnifier-frame`, `signal`, `sparkles`,
  `wand`, `wrench`, `robot`, `bust-minus` and `bust-plus`, for tools and people.
- `battery`, `battery-low`, `battery-full`, `battery-charging` and `battery-bang`, on one shell; `thermometer`,
  `thermometer-cold` and `thermometer-hot`, on one tube; `door-closed` and `door-open`, in one frame; `power`, `bell`,
  `droplet`, `droplets`, `flame`, `snowflake`, `waves`, `wind`, `cloud-rain`, `car`, `car-front`, `bus` and
  `fuel-pump`, for states on a dashboard. `cloud-rain` takes `--icon-cloud`, and `thermometer-hot`'s sun `--icon-sun`.
- `bell-struck`, `bolt-struck`, `bulb-struck`, `power-struck` and `wireless-struck`, each its glyph with a strike over
  it, and `speaker-x`, so swapping them moves nothing.
- `short-range`, `connector` and `remote-account`, plain pictures of a short-range radio link, a plug-in connector and
  an account elsewhere, for use where a third party's mark would otherwise stand.

### 0.4.0

- `shield`, `shield-bang` and `shield-check`, on one outline, for protection and its states; `pin` and `pin-struck`,
  a drawing pin, struck in `pin-struck` so swapping them moves nothing; `map-marker`, for a place, and `bookmark`.
- `upload`, `download`'s partner on the same tray; `cloud-upload` and `cloud-download`, on `cloud`'s outline opened
  for the arrow; `copy-plus`, `copy` with a plus; `unplug`, `plug` drawn away from its socket; `link`, two chain
  links; `busts`, two people.
- `branch`, `merge` and `compare`, for versions of a thing; `history`, `clock`'s hands inside `undo`'s arrow;
  `shuffle`, `list-numbered` and `folder-open`.
- `pulse`, `binary`, `chip`, `terminal`, `calculator`, `flask`, `hash`, `text` and `glasses`, for activity, data,
  hardware, the command line, sums, tests, numbers, text and reading. `bookmark` and `glasses` draw filled too.

### 0.3.0

- `./bodies`: each glyph's inner markup as a string, under its `./solid` name, with a `bodies` record keyed by
  `IconName` and `VIEW_BOX`, for an `<svg>` drawn by any framework or serialised on its own. A body sets no stroke
  width; the `<svg>` around it does.
- `spinner`, `refresh`, `undo`, `play`, `pause` and `stop`, for work in progress and playback; `spinner` turns in
  place about the centre, and `play`, `pause` and `stop` draw filled too.
- `network`, `cable`, `plug`, `broadcast` and `wireless`, for links and connections; `download`, `floppy`, `send`
  and `layers`, for moving and keeping data.
- `magnifier`, `funnel`, `cog`, `toggle-off` and `toggle-on`, for finding, filtering and settings; `flag`, `star`,
  `book`, `globe`, `stethoscope`, `bolt` and `clock`, for marking, reference, health, power and time. `star` draws
  filled too.

### 0.2.4

- `solenoid`, a fifth kind of switched load beside `bulb`, `fan`, `pump` and `switchboard`: a wound coil with its
  plunger out one end.

### 0.2.3

- `bulb`, `fan`, `pump` and `switchboard`, for kinds of switched load: a globe on its base, three swept blades about a
  hub, a centrifugal casing with its outlet, and a board with a row of breakers. They are drawn as a set, told apart
  down one column at text size.

### 0.2.2

- `menu`: three lines, for opening a navigation; `minus`, `plus`'s partner on the same line.
- `eye` and `eye-struck`, for showing and hiding a masked value: the same eye, struck in `eye-struck`, so swapping
  them moves nothing.
- `inverted`: a logic symbol's inversion bubble, for an output driven the opposite way.
- `copy`, `lock` and `unlock` are redrawn.

### 0.2.1

- `check-circle`, `x-circle` and `dashed-circle`, on `bang`'s circle, so the four line up as a column of statuses.

### 0.2.0

- The Solid components carry no inline style, so they draw under a CSP of `style-src 'self'`. Each has a 2
  `stroke-width` attribute and the class `ws-icon`, which a passed `class` joins; the sun and cloud parts have
  `ws-icon-sun` and `ws-icon-cloud`.
- `./icons.css`: `.ws-icon` reads `--icon-stroke`, `.ws-icon-sun` `--icon-sun` and `.ws-icon-cloud` `--icon-cloud`.

Migrating: on the components, `--icon-stroke`, `--icon-sun` and `--icon-cloud` now need `icons.css` imported, or a
plain `stroke-width` or `stroke` rule on `.ws-icon` and the part classes. The sprite and the glyph files are unchanged.

### 0.1.4

- `arrow-down-circle`, `certificate`, `certificate-pen`, `certificate-struck`, `envelope-key`, `exit`, `ledger`,
  `safe`, `seal`, `server` and `tunnel`: pictures for certificates and their authority, revocation and signing, servers,
  DKIM keys, VPNs, a password vault, an activity log, an update and leaving.
- `calendar`, `envelope`, `handset` and `paperclip` are redrawn.

### 0.1.3

- `morse`: a telegraph key sending dot, dash, dot, for Morse code.

### 0.1.2

- `bust`, `calendar`, `envelope`, `film`, `handset`, `landscape`, `page`, `paperclip`, `portico`, `speaker` and
  `speech-bubble`: pictures for records of people, organisations, events, documents, media and messages.

### 0.1.1

- `gauge`: a dial with a needle, for a dashboard.

### 0.1.0

Twenty-eight glyphs, one plain SVG each on a 24 grid with a 2 stroke in `currentColor` and round caps and joins:
alert, arrow-down, arrow-left, arrow-right, arrow-up, bang, check, chevron-down, chevron-left, chevron-right,
chevron-up, clear, cloud, copy, database, info, lock, moon, more, overcast, pencil, plus, scheme-system, sun, timer,
trash, unlock and x. `./sprite.svg` holds each as a `<symbol id="icon-<name>">` that draws with no CSS, and
`./glyphs/<name>.svg` each alone. `.` exports `ICON_NAMES` and `IconName`; `./solid` one function per glyph, in
camelCase, behind the `solid` export condition, with `solid-js` an optional peer. `--icon-stroke` sets the stroke's
width; `--icon-sun` and `--icon-cloud` colour the sun and cloud parts.

## `@wired-square/qr`

### 0.1.0

`QrCode` draws `value` as an SVG QR code named by `label`, with medium error correction and a four-module border, in
`--app-qr-dark` on `--app-qr-light` from kit's `theme.css`. It ships as TSX behind the `solid` export condition, its
styles in `./qr.css` in the cascade layer `qr`. `solid-js` is its peer, and `uqr`, the encoder, its one dependency.

## `@wired-square/store`

### 0.1.0

A framework-free store with zustand vanilla's semantics, without middleware or a replace mode. `.` exports
`createStore(init)`, whose `setState` drops a result identical to the state and shallow-merges anything else into a new
state, calling each listener with the new state and the previous one; the `Store` type; and `shallow`. `./solid`
exports `fromStore(store, selector, equals?)`, a signal of the selection that unsubscribes with its owner. `./react`
exports `useStore(store, selector?, equals?)` on `useSyncExternalStore`; `create(init)` or `create<S>()(init)`, a hook that is
also its store and gives the whole state with no selector; and `useShallow`, compatible with zustand's. All three compile to `dist/`;
`solid-js` and `react` are optional peers.
