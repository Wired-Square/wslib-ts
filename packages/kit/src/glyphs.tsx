// Written by scripts/icons.mjs from packages/icons/glyphs; the gates fail when it differs.
import type { JSX } from "solid-js";

const glyph = (children: JSX.Element) => (
  <svg aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="ws-icon">
    {children}
  </svg>
);

export const glyphs = {
  schemeSystem: () =>
    glyph(
      <>
        <rect x="3" y="4" width="18" height="12" rx="1.5"/>
        <path d="M10 16l-1 4h6l-1-4"/>
      </>,
    ),
  schemeLight: () =>
    glyph(
      <>
        <circle class="ws-icon-sun" cx="12" cy="12" r="4.25"/>
        <path class="ws-icon-sun" d="M12 3v3.25M12 17.75V21M3 12h3.25M17.75 12H21M5.64 5.64l2.3 2.3M16.06 16.06l2.3 2.3M18.36 5.64l-2.3 2.3M7.94 16.06l-2.3 2.3"/>
      </>,
    ),
  schemeDark: () => glyph(<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>),
  copy: () =>
    glyph(
      <>
        <rect x="3.5" y="8" width="12" height="13" rx="1.5"/>
        <path d="M8.5 8V4.5A1.5 1.5 0 0 1 10 3h9a1.5 1.5 0 0 1 1.5 1.5V15a1.5 1.5 0 0 1-1.5 1.5h-3.5"/>
        <path d="M7.5 12.5h4M7.5 16.5h4"/>
      </>,
    ),
  clear: () => glyph(<path d="M7 7l10 10M17 7 7 17"/>),
  chevron: () => glyph(<path d="M5 8.75 12 15.25 19 8.75"/>),
  more: () =>
    glyph(
      <>
        <circle cx="12" cy="5.5" r="1.25"/>
        <circle cx="12" cy="12" r="1.25"/>
        <circle cx="12" cy="18.5" r="1.25"/>
        <path d="M12 5.5h.01M12 12h.01M12 18.5h.01"/>
      </>,
    ),
  check: () => glyph(<path d="M4.5 13 9.5 18 19.5 5.5"/>),
  good: () =>
    glyph(
      <>
        <circle cx="12" cy="12" r="9"/>
        <path d="M7.75 12.5 10.75 15.5 16.25 9"/>
      </>,
    ),
  warn: () =>
    glyph(
      <>
        <circle cx="12" cy="12" r="9"/>
        <path d="M12 8v5"/>
        <path d="M12 16.5h.01"/>
      </>,
    ),
  bad: () =>
    glyph(
      <>
        <circle cx="12" cy="12" r="9"/>
        <path d="M9 9l6 6M15 9l-6 6"/>
      </>,
    ),
  neutral: () => glyph(<path d="M13.95 3.21A9 9 0 0 1 16.84 4.41M19.59 7.16A9 9 0 0 1 20.79 10.05M20.79 13.95A9 9 0 0 1 19.59 16.84M16.84 19.59A9 9 0 0 1 13.95 20.79M10.05 20.79A9 9 0 0 1 7.16 19.59M4.41 16.84A9 9 0 0 1 3.21 13.95M3.21 10.05A9 9 0 0 1 4.41 7.16M7.16 4.41A9 9 0 0 1 10.05 3.21"/>),
  masked: () =>
    glyph(
      <>
        <path d="M2.5 12a10.5 10.5 0 0 1 19 0a10.5 10.5 0 0 1-19 0z"/>
        <circle cx="12" cy="12" r="1.5"/>
        <path d="M12 12h.01"/>
        <path d="M3 3l18 18"/>
      </>,
    ),
  revealed: () =>
    glyph(
      <>
        <path d="M2.5 12a10.5 10.5 0 0 1 19 0a10.5 10.5 0 0 1-19 0z"/>
        <circle cx="12" cy="12" r="1.5"/>
        <path d="M12 12h.01"/>
      </>,
    ),
};
