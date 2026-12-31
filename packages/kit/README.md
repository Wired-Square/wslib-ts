# @wired-square/kit

SolidJS components for Wired Square's browser apps, the `--app-*` tokens they read (`theme.css`) and their styles
(`kit.css`), an error seam (`Refusal`), formatters, and helpers for testing under vitest and jsdom. No component names
a colour: every value it draws is a token, so an app restyles by redefining tokens, with `applyTheme`, or with
`IconSet` for the glyphs.

## Install

Point the scope at the mirror in the app's `.npmrc`, with a read token:

```ini
@wired-square:registry=https://mirror.wiredsquare.com/npm/
//mirror.wiredsquare.com/npm/:_authToken=${NPM_MIRROR_TOKEN}
```

```sh
npm install @wired-square/kit solid-js
```

An app that uses only `./core` leaves `solid-js` out.

npm 10's `npm install` can fail with "Cannot read properties of null (reading 'edgesOut')" over the optional `vitest`
peer. `npm ci` and npm 11 are unaffected.

## Entry points

| Subpath | What |
|---|---|
| `.` | The components and their helpers, as TSX |
| `./core` | Compiled JavaScript with no JSX, for plain node: `Refusal`, `refusalMessage`, `unanswered`, the formatters, `formatWhen`, `placePopover`, `duration`, `cx`, `unchanged`, the `Pending` types, the scheme and theme functions, the colour maths `hexToHueSaturation`, `hueSaturationToHex` and `normaliseHex`, `passkeysWork`, `answerWithPasskey` and `makePasskey`, `canonicalText`, `maskPartial` and `saveFile` |
| `./testing` | `mount`, `unmountAll`, `button`, `field`, `type`, `text`, `openMenu`, `chooseItem` and `itemDisabled`, as TSX |
| `./testing/setup` | A vitest `setupFiles` entry for jsdom, as TSX |
| `./testing/polyfills` | What jsdom lacks that the components stand on, with no `afterEach`, as TSX |
| `./theme.css` | The `--app-*` tokens |
| `./kit.css` | The components' styles, in the cascade layer `kit` |

`.`, `./testing`, `./testing/setup` and `./testing/polyfills` ship TSX source behind a `solid` export condition.
`vite-plugin-solid` finds it, compiles it with the app and keeps it out of vite's pre-bundler, so the app's vite config
needs nothing beyond the plugin:

```ts
import { defineConfig } from "vite";
import solid from "vite-plugin-solid";

export default defineConfig({ plugins: [solid()] });
```

When trying a local checkout through `link:` or `file:`, add `resolve: { dedupe: ["solid-js"] }`. A linked package
resolves `solid-js` from its own directory, and two copies of Solid are two reactive graphs.

`./core` is the same module the components import, so a `Refusal` from either entry is one class.

## Styles

Import the tokens, then the components' styles, once, in the entry module; no component imports its own CSS:

```ts
import "@wired-square/kit/theme.css";
import "@wired-square/kit/kit.css";
```

No component names a colour, and neither file loads a font or a URL, so a strict CSP needs no `unsafe-inline` for
styles.

`kit.css` puts every rule in the cascade layer `kit`, a public name that will not change. An app's own unlayered rules
beat the kit's whatever their specificity, and a rule the app adds to `@layer kit` sits at the kit's precedence instead.
That includes element rules: a global `input { padding: … }` or `button { … }` undoes the kit's sizing, such as the
room `SearchInput` keeps for its Clear button. Put such resets in a layer declared before the kit's,
`@layer reset, kit;`, so the kit wins over them. Drop any unlayered override written against the old order at the
same time: a leftover `.app-btn:focus-visible { box-shadow: none }` then removes the kit's only focus ring.

That assumes resets the app can put in a layer. Tailwind 3's output is unlayered, so its preflight, such as
`* { border-width: 0 }` and `button { padding: 0; background: transparent }`, beats everything in `@layer kit`. Declare
the order first, then put Tailwind's base in the reset layer:

```css
@layer reset, kit;
@layer reset {
  @tailwind base;
}
```

`CopyButton`'s negative inline margin lines its value up with plain text, but a shrink-to-fit parent, such as a flex
item sized by its content, then comes out 12px narrower than the button and wraps short values mid-word. Let such a
parent take the space instead: `flex: 1; min-width: 0`.

`ColourPicker` sets its colours through the CSSOM, never a `style` attribute, so it needs no `unsafe-inline` either. Its
wheel picks hue and saturation at full value, and a brightness, if given, stays a separate number; the maths is in
`./core`.

## Layout and text

`Stack`, `Row`, `Grid` and `Text` lay a screen out from the space and type scales, so an app writes no flex, gap or
font-size of its own. Each takes `as` for its element and passes `class` and other attributes through. A non-Solid
app writes the same classes and data attributes:

| Component | Class | Data attributes and modifiers |
|---|---|---|
| `Stack` | `app-stack` | `data-gap`: `xs` to `xl`, `--app-space-xs` to `-xl` |
| `Row` | `app-row`, centred | `data-gap`, `data-align` (`start`, `end`, `baseline`, `stretch`), `data-justify` (`centre`, `end`, `between`), `app-row--wrap`, `app-row--inline` |
| `Grid` | `app-grid` | `data-gap`, `data-columns` (`2` to `4`, the most; each column is at least `--app-grid-column-min`, so a narrow container gets fewer, with no media query) |
| `GridSpan` | `app-grid__span` | A grid child across the whole row |
| `Text` | `app-text` | `data-size` (`xs` to `3xl`, `--app-font-size-*` with `--app-line-height-*`), `data-tone` (`ink`, `muted`, `subtle`, `accent`, `good`, `warn`, `bad`), `data-weight="medium"`, `app-text--mono`, `app-text--italic`, `app-text--caps` (spaced by `--app-caps-tracking`), `app-text--truncate`, `numeric` |

```tsx
<Grid columns={2} gap="lg">
  <Field label="Name" />
  <GridSpan>
    <Text size="sm" tone="muted">Shown beside its name.</Text>
  </GridSpan>
</Grid>
```

`Stack`, `Row` and `Text` take `grow` (`app-grow`), to take the space left in the `Row` or `Stack` around them, and
`shrink` (`app-shrink`), to be narrower than their content. A flex item is otherwise at least as wide as its longest
word, or its whole line if it is truncated, so a growing one that holds a long value usually wants both:

```tsx
<Row gap="sm">
  <Stack grow shrink>
    <Text truncate>{device.name}</Text>
  </Stack>
  <Button>Rename</Button>
</Row>
```

## Field groups

`FieldGroup` puts one label, hint and error over several controls. It is a `role="group"` named by its label, not a
`<label>`, so each control inside keeps a name of its own, and it lays out nothing:

```tsx
<FieldGroup label="Address" error={taken()}>
  <Row gap="sm">
    <Field label="Host" labelHidden />
    <Field label="Port" labelHidden />
  </Row>
</FieldGroup>
```

## A list that can grow

`SelectOrAdd` offers the values already in use and, as its last choice, a text box for a new one, so people pick the
same wording:

```tsx
<SelectOrAdd label="Department" options={departments()} value={department()} onValue={setDepartment} maxlength={80} />
```

`onValue` hears only what was chosen or typed: `""` for the empty choice and as the text box opens, and the value held
before when the Back button or Escape leaves it. A `value` outside `options` is listed after them, and stays there when
another is chosen until the options change.

The text box closes when the caller changes `value` outside `onValue`, or when `options` gain the value typed, so
refreshing both after a save returns to the list. It closes too when the form around it is submitted with the box blank
or holding a value already in `options`, or, with no form around it, when a click lands elsewhere on the page; a new
value stays in the box, so a refused save can be corrected. It folds no capitals or spaces: what counts as the same
wording is the app's rule.

## Menus

A `Menu` holds `MenuItem`, `MenuItemCheckbox`, `MenuItemRadio` and `MenuItemUnavailable`, which the arrows, Home and
End move between. `MenuSeparator` draws a line between groups of items, and `MenuNotice` a sentence that is not an
item, such as why the items below are limited. The keys pass over both, so the menu names each notice it holds in its
`aria-describedby`, and a screen reader reads it when the menu opens. A `MenuItem` that is `disabled` with a `why`
shows the reason under its label; it stays the same button as either changes, so an item that turns unavailable
while focused keeps the focus.

## Tables

`Table` scrolls sideways inside its wrapper. `pinFirst` and `pinLast` keep the row's name and its controls in view as
it does. A row is a link or a button when one of its cells holds an `<a>` or `<button>` marked `data-row-action`,
which may be a router's own anchor: a click elsewhere on the row is forwarded to it, but not one on another control,
inside the row's `Menu`, or that ends a text selection. `TableGroup` heads a run of rows with a `<th
scope="rowgroup">` spanning every column of the head:

```tsx
<Table head={<><Th>Name</Th><Th>State</Th><Th unseen>Actions</Th></>} pinFirst pinLast>
  <TableGroup heading="Online">
    <Tr>
      <Td strong><A href="/hosts/alpha" data-row-action>alpha</A></Td>
      <Td>online</Td>
      <Td controls><Menu aria-label="Actions for alpha">…</Menu></Td>
    </Tr>
  </TableGroup>
</Table>
```

`StackedCell` puts two short lines in one cell, so the column needs only the width of the longer. The lower leads, as a
value below its heading; `lead="over"` leads with the upper, as a name with a note below:

```tsx
<Td><StackedCell lead="over" over={rule.name} under={rule.summary} /></Td>
```

## Ages

`useNow(intervalMs)` is the time as a signal, for a value that goes stale on its own. Every caller with the same
interval shares one clock, which stops while the page is hidden and is right at once when it is shown again:

```tsx
const now = useNow(1_000);
<Text tone="muted">{ago(reading().at, now())}</Text>;
```

## Battery gauge

`BatteryGauge` draws a battery filled to `level`, a percent, with a bolt while `flow` is `charging`, an arrow while it is
`discharging` and no mark while it is left out. It is read as one phrase, here "House battery: 62%, charging":

```tsx
<BatteryGauge label="House battery" level={62} flow="charging" colour="var(--app-good)" />
```

With `level` left out, or not a finite number, it is read as "unknown" and its outline is dashed, where 0% is solid and
empty. `colour` is any CSS colour, `var(--app-accent)` by default. The outline takes the colour of the text around it,
and the mark is `--app-gauge-mark` edged in `--app-gauge-mark-edge`, the same in either scheme. It is 1.5rem wide, and
`class` sets another width, 18px or more; the height follows.

## Toasts

Mount `<Toasts />` once at the app's root, inside any `IconSet`, and raise a sentence from anywhere, with no owner
needed:

```tsx
toast.good("Saved");
toast.bad(refusalMessage(err));
```

`good` and `neutral` leave after 5 s; `warn` and `bad` stay until dismissed. The region sits at the end of `<body>`, or
in the dialog opened last while one is open, so a modal dialog never makes it inert. A toast raised while no `<Toasts />`
is mounted is dropped, so a test mounts it beside the screen and finds the sentence with `text()`.

`toast.clear()` takes down every toast not raised with `keep`. Call it when the location changes, so that one page's
failure is not read as the next page's:

```tsx
const location = useLocation();
createEffect(on(() => location.pathname, toast.clear, { defer: true }));
```

To raise a toast and then navigate, give it `keep`, and it shows on the new page:

```tsx
toast.good("Host added", { keep: true });
navigate("/hosts");
```

`keep` outlasts one `clear()` only, so a redirect that changes the location a second time clears the toast. It does not
extend the 5 s of `good` and `neutral`.

## Pictures

`PlacePicture` is a dialog that moves and sizes a picture in a square frame, by drag, pinch, wheel, arrow keys or a
slider, and hands on a square JPEG. `readPicture` decodes a chosen file for it, refusing one that is not a picture:

```tsx
<PickFile
  label="Choose a picture"
  accept="image/*"
  onFile={(file) => void readPicture(file).then(setPicture, (err) => setProblem(refusalMessage(err)))}
  onProblem={setProblem}
/>
<Show when={picture()}>
  {(chosen) => <PlacePicture picture={chosen()} onPlaced={upload} onClose={() => setPicture(undefined)} />}
</Show>
```

The JPEG is redrawn from the pixels and carries no EXIF, so a photo's location is not sent. It is at most `size` a side,
512 by default, over `background`, white by default. `mask="square"` drops the circle the frame shows; what is saved is
the whole square under either. A refusal thrown from `onPlaced` stays in the dialog, and the picture is closed when the
dialog goes, so read the file again to place it again.

## Browsers

`Menu`, `Popover` and `Toasts` stand on the `popover` attribute, which sets the floor at WebKit 17 (Safari 17, and a
WKWebView on the same).

## The three seams

**Tokens.** Every value the kit draws is an `--app-*` custom property defined in `theme.css`. Restyle by redefining any
subset in a stylesheet imported after it, with dark values under both of `theme.css`'s dark selectors. The colour scheme
is `<html data-app-scheme>`: `applyScheme()` before `render` applies the stored choice (`storedScheme(fallback)` names
the default), and `SchemePicker` offers the `choices` given, all three by default; `compact` shows only the current
one's glyph, a button that opens a menu of them, drawn in the colour it inherits; on a bar of another colour, set
`--app-focus` there so its focus ring shows.

A solid `Badge` draws `--app-text-inverted` on `--app-good`, `--app-warn`, `--app-bad` and `--app-text-muted`, so an
app restyling one of those keeps it at 4.5:1 against `--app-text-inverted`.

**`applyTheme(tokens, darkTokens?)`** applies token values at runtime as one adopted stylesheet, replaced on each call.
A token set inline on `<html>`, by `documentElement.style.setProperty` say, beats that sheet, so an app that applies its
theme that way should switch to `applyTheme`.

**`IconSet`** replaces the glyphs the kit draws: `schemeSystem`, `schemeLight`, `schemeDark`, `empty` (`NothingYet`),
`more` (`Menu`'s trigger), `copy` (`CopyButton`), `clear` (`SearchInput`'s clear button and `Dialog`'s close button),
`chevron` (after a `Menu` trigger given `chevron`), `check` (a checked `MenuItemCheckbox` or `MenuItemRadio`),
`good`, `warn`, `bad` and `neutral` (`StatusMark` and a toast's mark), and `masked` and `revealed` (`MaskedValue`'s
button, at rest and held). Each
is a `() => JSX.Element`, and a nested set merges over the outer one.

```tsx
<IconSet icons={{ schemeDark: () => <MoonIcon /> }}>
  <App />
</IconSet>
```

## Errors

Throw `Refusal` with a sentence written for a person, and `Form`, `Confirm`, `createAction`, `Loaded`,
`ScreenBoundary` and `PendingChange` show it as it is. Anything else thrown shows a fixed sentence and is logged. Mark a
request nothing answered with `new Refusal(message, { unanswered: true })`. A transport's own error class can extend
`Refusal`.

## Passkeys and proof

`answerWithPasskey` and `makePasskey` hand a server's WebAuthn options, as JSON, to the browser and give back the
credential as JSON. The sentence each takes is the `Refusal` thrown when the browser gives no credential, since its own
error says only that the person cancelled or no passkey matched. Offer either only where `passkeysWork()`, which is
false outside a secure context:

```ts
await signIn(await answerWithPasskey(options, "No passkey was used. Try again when you are ready."));
```

`createProof` is for a server that asks the person to confirm it is them before some acts. Make one for the app, wrap
each such act in `proved`, and show a prompt while `asked()` is defined, calling it with `true` once they have
confirmed or `false` when they give up:

```tsx
export const { proved, asked } = createProof({
  needsProof: (error) => error instanceof ApiError && error.code === "reauthentication_required",
  refused: "Not done: that needs you to confirm it is you first.",
});

<Show when={asked()}>{(answer) => <ProveItsYou onProved={() => answer()(true)} onClose={() => answer()(false)} />}</Show>;
await proved(() => removePasskey(id));
```

Acts that wait at once share one prompt, and its answer settles them all.

## Editing what the server owns

`createServerDraft` is an editable copy of a value the server owns, for a form that stays up while its query refetches.
An untouched draft follows the server, and an edited one keeps its text until it is saved or reset:

```tsx
const [draft, setDraft, dirty, reset] = createServerDraft(() => toDraft(props.door));
<Field label="Name" value={draft().name} onValue={(name) => setDraft((held) => ({ ...held, name }))} />;
<Button disabled={!dirty()} onClick={reset}>Discard</Button>;
```

`differs` replaces the comparison, which is `unchanged`'s by default: it decides both what an edit is and whether the
server's value has moved, so an edit to a field it ignores is not kept. With `perField`, an object's untouched fields
follow the server while another is being edited, so saving the one cannot put the others back.

`createRowList` is the same over a list, with `patch`, `add` and `remove`. The order of the rows is not a difference.
`comparable` picks what of a row is compared, such as a row without its nulls, and `normalise` puts a row right as it is
patched or added. `changes()` is every row once any has changed, and `undefined` until then. `RowList` draws it, under
one line of headings, or with a heading over each cell where its container is under 40rem wide:

```tsx
const pins = createRowList(() => props.door.pins);
<RowList
  rows={pins.rows()}
  empty={<Text tone="subtle">No pins yet.</Text>}
  columns={[
    {
      heading: "Name",
      cell: (row, index) => (
        <Field label="Name" labelHidden value={row().name} onValue={(name) => pins.patch(index, { name })} />
      ),
    },
    { track: "auto", cell: (_, index) => <Button onClick={() => pins.remove(index)}>Remove</Button> },
  ]}
/>;
```

`gap` sets the space between the columns. The list fills its container's width, so it needs a parent that has one: a
flex item sized by its contents collapses it.

## Sensitive values

`MaskedValue` hides a value behind a mask that is as wide whatever the value's length. `edges` leaves that many
characters showing at each end, and `canReveal` adds a button that shows the value while it is held. `maskPartial` is
the same mask as a string, for a title or a toast:

```tsx
<MaskedValue value={card.key} label="card key" edges={2} canReveal={isAdmin()} />
```

It takes its size, colour and weight from the text around it, so put it in a `Text` to set them.

The mask is only on the screen: the value is still in the page's memory, so send it only to those who may see it.

## Leaving with something unsaved

`LeaveGuard` asks before the page is left, closed or reloaded while `when` holds. Its children say what is lost, and
`title` and `verb` reword the question. The kit has no router, so the app hands it `useBeforeLeave` from
`@solidjs/router`, 0.15 or 1.0:

```tsx
<LeaveGuard when={dirty()} useBeforeLeave={useBeforeLeave} keptAt={(path) => path.startsWith("/messages/")}>
  Your changes to this rule are not saved.
</LeaveGuard>
```

It does not ask about a navigation with `replace`, as after a delete or a sign-out, one that stays on the same path, or
one to a path where `keptAt` says nothing is lost. It reads Back and Forward from the address bar, so it suits the
router's `Router`, not its `HashRouter`.

The router tells Back and Forward by an entry number it takes from `history.length`, which browsers stop at 50. Past
that it reports neither, so nothing is asked, unless the app numbers its history entries itself.

## Testing

With vitest and jsdom, name the setup in `setupFiles`, then mount and find things by their words:

```ts
// vitest.config.ts
test: { environment: "jsdom", setupFiles: ["@wired-square/kit/testing/setup"] }
```

```tsx
import { button, mount, text } from "@wired-square/kit/testing";

mount(() => <Settings />, { wrap: (screen) => <Router>{screen()}</Router> });
button("Save").click();
```

`field` finds a control by its label, or an input by its `aria-label`, so a `Toggle` is found whether or not its label
is shown.

`openMenu` opens a `Menu` by its `aria-label`, and `chooseItem` and `itemDisabled` find an item of the open one by its
words, a disabled item's `why` included. Each takes the whole of them as a string, or a pattern:

```tsx
openMenu("Actions for alpha");
expect(itemDisabled(/^Restart/)).toBe(true);
chooseItem("Rename");
```

A helper that puts its own provider around a caller's `wrap` passes it as `around`, and `mount` still returns what
`wrap` yields.

The setup does nothing in a test file without a DOM, so it is safe as a global entry in a suite that mixes the node
and jsdom environments. After each test it unmounts everything and restores every mock, a spy made at module scope
included. An app that keeps such spies names `@wired-square/kit/testing/polyfills` in `setupFiles` instead, and writes
its own `afterEach(unmountAll)`.

## Peers

- `solid-js` ^1.9.11, optional, for `.` and the `./testing` entries.
- `vitest` ^3.2.0 || ^4.0.0 || ^5.0.0, optional, for `./testing` and `./testing/setup`.

`./core` needs neither.

## Moved names

- From `@wired-square/appliance-ui` (the 0.17.x installed from git) to here, and `./core`, in its 0.1.0: `Refusal` and
  `refusalMessage`.
