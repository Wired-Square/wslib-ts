# @wired-square/qr

A QR code as a SolidJS component, drawn as SVG.

## Install

Point the scope at the mirror in the app's `.npmrc`, with a read token:

```ini
@wired-square:registry=https://mirror.wiredsquare.com/npm/
//mirror.wiredsquare.com/npm/:_authToken=${NPM_MIRROR_TOKEN}
```

```sh
npm install @wired-square/qr solid-js
```

## Entry points

| Subpath | What |
|---|---|
| `.` | `QrCode`, as TSX behind the `solid` export condition |
| `./qr.css` | Its styles, in the cascade layer `qr` |

`vite-plugin-solid` finds the TSX, compiles it with the app and keeps it out of vite's pre-bundler, so the app's vite
config needs nothing beyond the plugin.

## Use

Import the tokens from `@wired-square/kit/theme.css`, then `qr.css`, once, in the entry module:

```ts
import "@wired-square/kit/theme.css";
import "@wired-square/qr/qr.css";
```

```tsx
import { QrCode } from "@wired-square/qr";

<QrCode value={enrolment().uri} label="QR code of the key, for an authenticator app" />
```

`value` is what a scanner reads, and `label` names the code for a screen reader. It has medium error correction and a
four-module border, and is 12rem wide or its container's width if that is less.

It draws in `--app-qr-dark` on `--app-qr-light`, black on white in either colour scheme, since a scanner needs the
contrast. An app without the kit defines the two itself.

## Peers

- `solid-js` ^1.9.11.

`uqr` ^0.1.3, its QR encoder, is its one dependency.
