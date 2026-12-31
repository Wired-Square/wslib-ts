# @wired-square/icons

Wired Square's glyphs, one plain SVG each on a 24 grid, stroked in `currentColor` with round caps and joins: as a
sprite and as single files for any page, their names as data, their inner markup as strings, and Solid components.

![The icons](preview.svg)

## Install

Point the scope at the mirror in the app's `.npmrc`, with a read token:

```ini
@wired-square:registry=https://mirror.wiredsquare.com/npm/
//mirror.wiredsquare.com/npm/:_authToken=${NPM_MIRROR_TOKEN}
```

```sh
npm install @wired-square/icons
```

## Entry points

| Subpath | What |
|---|---|
| `.` | Compiled JavaScript with types: `ICON_NAMES` and the `IconName` type |
| `./bodies` | Compiled JavaScript with types: each glyph's inner markup as a string, named as in `./solid`, the `bodies` record keyed by name, and `VIEW_BOX` |
| `./solid` | One function per glyph, named in camelCase (`schemeSystem` for `scheme-system`), as TSX behind the `solid` export condition |
| `./icons.css` | The rules that let `--icon-stroke`, `--icon-sun` and `--icon-cloud` reach the components |
| `./sprite.svg` | Every glyph as a `<symbol id="icon-<name>">` |
| `./glyphs/<name>.svg` | Each glyph alone |

A glyph's name is its file's, in kebab-case: `access-card`, `alert`, `archive`, `arrow-down`, `arrow-down-circle`,
`arrow-down-line`, `arrow-left`, `arrow-right`, `arrow-up`, `arrow-up-circle`, `bang`, `bar-chart`, `battery`,
`battery-bang`, `battery-charging`, `battery-full`, `battery-low`, `bell`, `bell-struck`, `binary`, `bolt`,
`bolt-struck`, `book`, `bookmark`, `box-in`, `branch`, `broadcast`, `bulb`, `bulb-struck`, `bus`, `bust`, `bust-minus`,
`bust-plus`, `busts`, `cable`, `calculator`, `calendar`, `car`, `car-front`, `certificate`, `certificate-pen`,
`certificate-struck`, `check`, `check-circle`, `check-double`, `check-square`, `chevron-down`, `chevron-left`,
`chevron-right`, `chevron-up`, `chevrons-left`, `chevrons-right`, `chevrons-up`, `chip`, `circle`, `clear`,
`clipboard-copy`, `clipboard-list`, `clipboard-paste`, `clock`, `cloud`, `cloud-download`, `cloud-rain`, `cloud-upload`,
`cog`, `coil`, `compare`, `connector`, `copy`, `copy-plus`, `crosshair`, `dashed-circle`, `database`, `database-bolt`,
`divide`, `door-closed`, `door-open`, `dot-circle`, `download`, `drive`, `drive-download`, `drive-upload`, `droplet`,
`droplets`, `envelope`, `envelope-key`, `exit`, `expand`, `eye`, `eye-struck`, `fan`, `fast-forward`, `film`, `flag`,
`flame`, `flask`, `floorplan`, `floppy`, `fold`, `folder-branch`, `folder-open`, `fuel-pump`, `funnel`, `gauge`,
`generator`, `glasses`, `globe`, `grid`, `grip`, `handset`, `hash`, `history`, `house`, `hvac`, `info`, `inverted`,
`key`, `landscape`, `layers`, `layout`, `ledger`, `lifebuoy`, `line-chart`, `link`, `list`, `list-check`, `list-filter`,
`list-numbered`, `list-plus`, `list-x`, `lock`, `magnifier`, `magnifier-frame`, `map-marker`, `menu`, `merge`, `minus`,
`monitor`, `moon`, `more`, `morse`, `network`, `not-equal`, `overcast`, `page`, `page-code`, `page-diff`, `page-down`,
`page-plus`, `page-up`, `page-x`, `palette`, `paperclip`, `pause`, `pen-nib`, `pencil`, `pin`, `pin-struck`, `play`,
`play-circle`, `plug`, `plus`, `portico`, `power`, `power-struck`, `pull-request`, `pulse`, `pump`, `pylon`,
`pylon-large`, `question-circle`, `radar`, `redo`, `refresh`, `remote-account`, `rewind`, `robot`, `ruler`, `safe`,
`scheme-system`, `seal`, `send`, `server`, `shapes`, `shield`, `shield-bang`, `shield-check`, `short-range`, `shuffle`,
`sidebar`, `sidebar-close`, `signal`, `skip-back`, `skip-forward`, `slash-square`, `sliders`, `snowflake`, `solenoid`,
`sparkles`, `speaker`, `speaker-x`, `speech-bubble`, `spinner`, `star`, `stethoscope`, `stop`, `stop-circle`, `sun`,
`swap`, `swap-vertical`, `switchboard`, `target`, `terminal`, `text`, `text-select`, `thermometer`, `thermometer-cold`,
`thermometer-hot`, `tiles`, `timer`, `toggle-off`, `toggle-on`, `trash`, `tunnel`, `undo`, `unfold`, `unlink`, `unlock`,
`unplug`, `upload`, `wand`, `waves`, `wind`, `window`, `wireless`, `wireless-struck`, `workflow`, `wrench`, `x` and
`x-circle`.

`spinner` is drawn about the centre, so a CSS rotation turns it in place. `play`, `stop`, `pause`, `fast-forward`,
`rewind`, `skip-back`, `skip-forward`, `star`, `bookmark` and `glasses` are closed outlines that also draw filled, with
`fill="currentColor"`.

## Without a bundler

Copy `dist/sprite.svg` beside the page and point at a symbol. The stroke is set on each symbol, so no CSS is needed:

```html
<svg width="24" height="24" aria-hidden="true"><use href="sprite.svg#icon-check" /></svg>
```

## Any framework

A body is the shapes alone, for an `<svg>` the app draws itself, which survives being serialised where a `<use>` does
not. That `<svg>` sets the view box, `fill="none"`, `stroke="currentColor"`, the stroke width and round caps and
joins; the body sets none of them. Import a body by name and a bundler drops the rest:

```js
import { VIEW_BOX, check } from "@wired-square/icons/bodies";

button.insertAdjacentHTML(
  "afterbegin",
  `<svg viewBox="${VIEW_BOX}" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${check}</svg>`,
);
```

`bodies[name]` takes an `IconName` from data. The sun and cloud parts keep the glyph files' inline style, so they read
`--icon-sun` and `--icon-cloud` with no stylesheet, and draw in `currentColor` under a CSP without `'unsafe-inline'`.

## Solid

```tsx
import { IconSet } from "@wired-square/kit";
import { check, more } from "@wired-square/icons/solid";

<button type="button">{check()} Save</button>;
<span>{check({ "aria-hidden": false, role: "img", "aria-label": "Saved", width: "2em", height: "2em" })}</span>;
<IconSet icons={{ more }}>{/* every Menu below draws this more */}</IconSet>;
```

Each draws a 1em `<svg>`, hidden from assistive technology, and takes any SVG attribute over its defaults. Each has
the shape of a kit `IconSet` glyph, so it can stand in for one.

## Stroke and colour parts

The components carry no inline style, so they draw under a CSP of `style-src 'self'`. Each has a 2 `stroke-width` as
an attribute and the class `ws-icon`, so any stylesheet rule can set the width: `.large .ws-icon { stroke-width: 1.5; }`.
Import `@wired-square/icons/icons.css` to set it with `--icon-stroke` instead, on the svg or any ancestor:
`.large { --icon-stroke: 1.5; }`. A component's `class` joins `ws-icon`.

The sun in `sun`, `overcast` and `thermometer-hot` has the class `ws-icon-sun`, and the cloud in `cloud`,
`cloud-upload`, `cloud-download`, `cloud-rain` and `overcast` `ws-icon-cloud`, each drawn in `currentColor` unless a
rule says otherwise. With `icons.css` they read `--icon-sun` and `--icon-cloud`:
`.weather { --icon-sun: var(--app-warn); }`.

The sprite and the glyph files set the stroke with an inline style that reads the same three properties, falling back
to 2 and `currentColor`, so they need no stylesheet, through a `<use>` too.

## Peers

- `solid-js` ^1.9.11, optional, for `./solid`.

`.`, `./bodies`, `icons.css`, the sprite and the glyph files need nothing installed.
