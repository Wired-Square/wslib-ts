// Written by scripts/icons.mjs from packages/icons/glyphs; the gates fail when it differs.
import { splitProps } from "solid-js";
import type { JSX } from "solid-js";

export type IconProps = JSX.SvgSVGAttributes<SVGSVGElement>;

const Glyph = (props: IconProps) => {
  const [own, rest] = splitProps(props, ["class"]);
  return <svg aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class={own.class ? `ws-icon ${own.class}` : "ws-icon"} {...rest} />;
};

export const accessCard = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="4.5" y="2.5" width="15" height="19" rx="2"/>
    <path d="M10 6.5h4"/>
    <circle cx="12" cy="12.5" r="2"/>
    <path d="M7.75 21.5a4.25 4.25 0 0 1 8.5 0"/>
  </Glyph>
);

export const alert = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 3 21 21H3Z"/>
    <path d="M12 10v5"/>
    <path d="M12 18h.01"/>
  </Glyph>
);

export const archive = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3 4h18v5H3z"/>
    <path d="M5 9v11.5h14V9"/>
    <rect x="9" y="12.5" width="6" height="3" rx="1.5"/>
  </Glyph>
);

export const arrowDownCircle = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="12" r="9"/>
    <path d="M12 7.25v9.5"/>
    <path d="M15.9 13.13 12 16.75 8.1 13.13"/>
  </Glyph>
);

export const arrowDownLine = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 3.5v12M7 10.75 12 15.5l5-4.75"/>
    <path d="M5 20h14"/>
  </Glyph>
);

export const arrowDown = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 4.75 12 19.25"/>
    <path d="M17.6 14.05 12 19.25 6.4 14.05"/>
  </Glyph>
);

export const arrowLeft = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M19.25 12 4.75 12"/>
    <path d="M9.95 17.6 4.75 12 9.95 6.4"/>
  </Glyph>
);

export const arrowRight = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M4.75 12 19.25 12"/>
    <path d="M14.05 6.4 19.25 12 14.05 17.6"/>
  </Glyph>
);

export const arrowUpCircle = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="12" r="9"/>
    <path d="M12 16.75v-9.5"/>
    <path d="M8.1 10.87 12 7.25 15.9 10.87"/>
  </Glyph>
);

export const arrowUp = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 19.25 12 4.75"/>
    <path d="M6.4 9.95 12 4.75 17.6 9.95"/>
  </Glyph>
);

export const bang = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="12" r="9"/>
    <path d="M12 8v5"/>
    <path d="M12 16.5h.01"/>
  </Glyph>
);

export const barChart = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3.5 3.5v17h17"/>
    <path d="M8.5 16.5v-4M13 16.5v-10M17.5 16.5v-7"/>
  </Glyph>
);

export const batteryBang = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="2.5" y="6" width="16" height="12" rx="2"/>
    <path d="M21.5 10.5v3"/>
    <path d="M10.5 9.25v2.5M10.5 15h.01"/>
  </Glyph>
);

export const batteryCharging = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="2.5" y="6" width="16" height="12" rx="2"/>
    <path d="M21.5 10.5v3"/>
    <path d="M11.75 9 8.5 12.25h4L9.25 15.5"/>
  </Glyph>
);

export const batteryFull = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="2.5" y="6" width="16" height="12" rx="2"/>
    <path d="M21.5 10.5v3"/>
    <path d="M6.5 10v4M10.5 10v4M14.5 10v4"/>
  </Glyph>
);

export const batteryLow = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="2.5" y="6" width="16" height="12" rx="2"/>
    <path d="M21.5 10.5v3"/>
    <path d="M6.5 10v4"/>
  </Glyph>
);

export const battery = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="2.5" y="6" width="16" height="12" rx="2"/>
    <path d="M21.5 10.5v3"/>
  </Glyph>
);

export const bellStruck = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M6 17V11a6 6 0 0 1 12 0v6"/>
    <path d="M3.5 17h17"/>
    <path d="M12 5V3M10.5 20.5h3"/>
    <path d="M3 3l18 18"/>
  </Glyph>
);

export const bell = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M6 17V11a6 6 0 0 1 12 0v6"/>
    <path d="M3.5 17h17"/>
    <path d="M12 5V3M10.5 20.5h3"/>
  </Glyph>
);

export const binary = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M5.5 5 7.5 3.5v7"/>
    <rect x="13.5" y="3.5" width="5" height="7" rx="2.5"/>
    <rect x="5.5" y="13.5" width="5" height="7" rx="2.5"/>
    <path d="M16.5 15 18.5 13.5v7"/>
  </Glyph>
);

export const boltStruck = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M14 2.5 5.5 13.5h6l-1.5 8 8.5-11h-6z"/>
    <path d="M3 3l3.5 3.5M17.5 17.5 21 21"/>
  </Glyph>
);

export const bolt = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M14 2.5 5.5 13.5h6l-1.5 8 8.5-11h-6z"/>
  </Glyph>
);

export const book = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 6.5C10 4.75 7 4.25 3 4.75v13.5c4-.5 7 0 9 1.75 2-1.75 5-2.25 9-1.75V4.75c-4-.5-7 0-9 1.75z"/>
    <path d="M12 6.5V20"/>
  </Glyph>
);

export const bookmark = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M6.5 3.5h11v17l-5.5-4.5-5.5 4.5z"/>
  </Glyph>
);

export const boxIn = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M2.5 8 5 11.5h3.5M21.5 8 19 11.5h-3.5"/>
    <path d="M5 11.5v9h14v-9"/>
    <path d="M12 3v13.5M8.75 13.25 12 16.5l3.25-3.25"/>
  </Glyph>
);

export const branch = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M7 3.5v12.25"/>
    <circle cx="7" cy="18" r="2.25"/>
    <circle cx="17" cy="6" r="2.25"/>
    <path d="M7 13.5c0-4 3-6.75 7.75-7.5"/>
  </Glyph>
);

export const broadcast = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="10" r="1.5"/>
    <path d="M12 11.5V21"/>
    <path d="M8.82 13.18A4.5 4.5 0 0 1 8.82 6.82M5.49 15.46A8.5 8.5 0 0 1 5.49 4.54M15.18 6.82A4.5 4.5 0 0 1 15.18 13.18M18.51 4.54A8.5 8.5 0 0 1 18.51 15.46"/>
  </Glyph>
);

export const bulbStruck = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M9 16.5v-1.2A6.5 6.5 0 1 1 15 15.3v1.2z"/>
    <path d="M9.5 19.5h5M11 21.5h2"/>
    <path d="M3 3l18 18"/>
  </Glyph>
);

export const bulb = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M9 16.5v-1.2A6.5 6.5 0 1 1 15 15.3v1.2z"/>
    <path d="M9.5 19.5h5M11 21.5h2"/>
  </Glyph>
);

export const bus = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="4.5" y="3" width="15" height="15.5" rx="2"/>
    <path d="M4.5 12h15"/>
    <path d="M8 15.25h.01M16 15.25h.01"/>
    <path d="M7.5 18.5V21M16.5 18.5V21M2 7.5v3M22 7.5v3"/>
  </Glyph>
);

export const bustMinus = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="10" cy="7" r="3.5"/>
    <path d="M2.5 21a7.5 7.5 0 0 1 15 0"/>
    <path d="M16.5 11h5"/>
  </Glyph>
);

export const bustPlus = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="10" cy="7" r="3.5"/>
    <path d="M2.5 21a7.5 7.5 0 0 1 15 0"/>
    <path d="M16.5 11h5M19 8.5v5"/>
  </Glyph>
);

export const bust = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="7" r="3.5"/>
    <path d="M4.5 21a7.5 7.5 0 0 1 15 0"/>
  </Glyph>
);

export const busts = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="9" cy="7.5" r="3.25"/>
    <path d="M2.5 20.5a6.5 6.5 0 0 1 13 0"/>
    <circle cx="16.5" cy="6.25" r="2.5"/>
    <path d="M16.5 13.75a5 5 0 0 1 5 5v1.75"/>
  </Glyph>
);

export const cable = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="11" y="5.5" width="8" height="7" rx="1.5"/>
    <path d="M13 5.5V2.5h4v3"/>
    <path d="M15 12.5v1a3 3 0 0 1-3 3H8a3 3 0 0 0-3 3V21"/>
  </Glyph>
);

export const calculator = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="4.5" y="2.5" width="15" height="19" rx="2"/>
    <rect x="7.5" y="5.5" width="9" height="4" rx="1"/>
    <path d="M8.5 13.5h.01M12 13.5h.01M15.5 13.5h.01M8.5 17.5h.01M12 17.5h.01M15.5 17.5h.01"/>
  </Glyph>
);

export const calendar = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3" y="5.5" width="18" height="15" rx="2"/>
    <path d="M7.5 3.5v4M16.5 3.5v4"/>
    <path d="M3 11h18"/>
    <path d="M7.5 14.5h.01M12 14.5h.01M16.5 14.5h.01M7.5 17.5h.01M12 17.5h.01"/>
  </Glyph>
);

export const carFront = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M6 10.5 8 4.5h8l2 6"/>
    <rect x="4" y="10.5" width="16" height="7.5" rx="1.5"/>
    <path d="M8 14.25h.01M16 14.25h.01"/>
    <path d="M6.5 18v2.5M17.5 18v2.5"/>
  </Glyph>
);

export const car = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M4.75 17H2.5V9a2 2 0 0 1 2-2H12l4 5 3.5.75a2.5 2.5 0 0 1 2 2.5V17h-2.25M9.25 17h5.5"/>
    <path d="M2.5 12H16"/>
    <circle cx="7" cy="17" r="2.25"/>
    <circle cx="17" cy="17" r="2.25"/>
  </Glyph>
);

export const certificatePen = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M9.5 16.5H5a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V6M21 11.5v3a2 2 0 0 1-2 2h-4.5"/>
    <circle cx="12" cy="16" r="2.75"/>
    <path d="M10.5 18.5 9.5 21M13.5 18.5l1 2.5"/>
    <path d="M6.5 7.5h7.5"/>
    <path d="M15 12.5 18 11.5l3.25-3.25-2.5-2.5L15.5 9z"/>
  </Glyph>
);

export const certificateStruck = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M9.5 16.5H5a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-4.5"/>
    <circle cx="12" cy="16" r="2.75"/>
    <path d="M10.5 18.5 9.5 21M13.5 18.5l1 2.5"/>
    <path d="M7 7.5h10M9 11h6"/>
    <path d="M3 3l18 18"/>
  </Glyph>
);

export const certificate = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M9.5 16.5H5a2 2 0 0 1-2-2V5.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-4.5"/>
    <circle cx="12" cy="16" r="2.75"/>
    <path d="M10.5 18.5 9.5 21M13.5 18.5l1 2.5"/>
    <path d="M7 7.5h10M9 11h6"/>
  </Glyph>
);

export const checkCircle = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="12" r="9"/>
    <path d="M7.75 12.5 10.75 15.5 16.25 9"/>
  </Glyph>
);

export const checkDouble = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M2.5 13 7 17.5 15.25 7"/>
    <path d="M12 16.25 13.25 17.5 21.5 7"/>
  </Glyph>
);

export const checkSquare = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="2"/>
    <path d="M7.75 12.5 10.75 15.5 16.25 9"/>
  </Glyph>
);

export const check = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M4.5 13 9.5 18 19.5 5.5"/>
  </Glyph>
);

export const chevronDown = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M5 8.75 12 15.25 19 8.75"/>
  </Glyph>
);

export const chevronLeft = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M15.25 5 8.75 12 15.25 19"/>
  </Glyph>
);

export const chevronRight = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M8.75 19 15.25 12 8.75 5"/>
  </Glyph>
);

export const chevronUp = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M19 15.25 12 8.75 5 15.25"/>
  </Glyph>
);

export const chevronsLeft = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M11.75 5 5.25 12 11.75 19"/>
    <path d="M18.75 5 12.25 12 18.75 19"/>
  </Glyph>
);

export const chevronsRight = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12.25 19 18.75 12 12.25 5"/>
    <path d="M5.25 19 11.75 12 5.25 5"/>
  </Glyph>
);

export const chevronsUp = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M19 11.75 12 5.25 5 11.75"/>
    <path d="M19 18.75 12 12.25 5 18.75"/>
  </Glyph>
);

export const chip = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="6" y="6" width="12" height="12" rx="1.5"/>
    <path d="M10 2.5V6M14 2.5V6M10 18v3.5M14 18v3.5M2.5 10H6M2.5 14H6M18 10h3.5M18 14h3.5"/>
    <path d="M9.25 9.25h.01"/>
  </Glyph>
);

export const circle = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="12" r="9"/>
  </Glyph>
);

export const clear = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M7 7l10 10M17 7 7 17"/>
  </Glyph>
);

export const clipboardCopy = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M8 5H5v16h14v-1.5M16 5h3v2"/>
    <path d="M8 7V4.5h2a2 2 0 0 1 4 0h2V7z"/>
    <path d="M21.5 13.5H10M13.25 10.25 10 13.5l3.25 3.25"/>
  </Glyph>
);

export const clipboardList = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M8 5H5v16h14V5h-3"/>
    <path d="M8 7V4.5h2a2 2 0 0 1 4 0h2V7z"/>
    <path d="M8.75 12h.01M12 12h3.25M8.75 16.5h.01M12 16.5h3.25"/>
  </Glyph>
);

export const clipboardPaste = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M8 5H5v16h14v-1.5M16 5h3v2"/>
    <path d="M8 7V4.5h2a2 2 0 0 1 4 0h2V7z"/>
    <path d="M10 13.5h11.5M18.25 10.25l3.25 3.25-3.25 3.25"/>
  </Glyph>
);

export const clock = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="12" r="9"/>
    <path d="M12 6.25V12h3.5"/>
  </Glyph>
);

export const cloudDownload = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path class="ws-icon-cloud" d="M9.5 19H7a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 9.5a4.75 4.75 0 0 1 0 9.5h-2.5"/>
    <path d="M12 12.5V21M9 18l3 3 3-3"/>
  </Glyph>
);

export const cloudRain = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path class="ws-icon-cloud" d="M7 19a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 9.5a4.75 4.75 0 0 1 0 9.5"/>
    <path d="M10.25 13v5M13.75 16v5"/>
  </Glyph>
);

export const cloudUpload = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path class="ws-icon-cloud" d="M9.5 19H7a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 9.5a4.75 4.75 0 0 1 0 9.5h-2.5"/>
    <path d="M12 21V12.5M9 15.5l3-3 3 3"/>
  </Glyph>
);

export const cloud = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path class="ws-icon-cloud" d="M7 19a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 9.5a4.75 4.75 0 0 1 0 9.5z"/>
  </Glyph>
);

export const cog = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M9.84 5.34 10.02 2.71 13.98 2.71 14.16 5.34 16.68 6.8 19.06 5.64 21.04 9.06 18.85 10.54 18.85 13.46 21.04 14.94 19.06 18.36 16.68 17.2 14.16 18.66 13.98 21.29 10.02 21.29 9.84 18.66 7.32 17.2 4.94 18.36 2.96 14.94 5.15 13.46 5.15 10.54 2.96 9.06 4.94 5.64 7.32 6.8z"/>
    <circle cx="12" cy="12" r="3"/>
  </Glyph>
);

export const coil = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3 3H15A4.5 4.5 0 0 1 15 12H9A4.5 4.5 0 0 0 9 21H21"/>
  </Glyph>
);

export const compare = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="6" cy="5" r="2.25"/>
    <path d="M6 7.25V20"/>
    <circle cx="18" cy="19" r="2.25"/>
    <path d="M18 16.75V4"/>
    <path d="M9.5 9.5h5M12.5 7.5l2 2-2 2"/>
    <path d="M14.5 14.5h-5M11.5 12.5l-2 2 2 2"/>
  </Glyph>
);

export const connector = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M7 10V3h10v7"/>
    <rect x="5" y="10" width="14" height="11" rx="2"/>
    <path d="M10 6v1M14 6v1"/>
  </Glyph>
);

export const copyPlus = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3.5" y="8" width="12" height="13" rx="1.5"/>
    <path d="M8.5 8V4.5A1.5 1.5 0 0 1 10 3h9a1.5 1.5 0 0 1 1.5 1.5V15a1.5 1.5 0 0 1-1.5 1.5h-3.5"/>
    <path d="M9.5 12v5M7 14.5h5"/>
  </Glyph>
);

export const copy = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3.5" y="8" width="12" height="13" rx="1.5"/>
    <path d="M8.5 8V4.5A1.5 1.5 0 0 1 10 3h9a1.5 1.5 0 0 1 1.5 1.5V15a1.5 1.5 0 0 1-1.5 1.5h-3.5"/>
    <path d="M7.5 12.5h4M7.5 16.5h4"/>
  </Glyph>
);

export const crosshair = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="12" r="6.5"/>
    <path d="M12 2.5V8M21.5 12H16M12 21.5V16M2.5 12H8"/>
    <path d="M12 12h.01"/>
  </Glyph>
);

export const dashedCircle = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M13.95 3.21A9 9 0 0 1 16.84 4.41M19.59 7.16A9 9 0 0 1 20.79 10.05M20.79 13.95A9 9 0 0 1 19.59 16.84M16.84 19.59A9 9 0 0 1 13.95 20.79M10.05 20.79A9 9 0 0 1 7.16 19.59M4.41 16.84A9 9 0 0 1 3.21 13.95M3.21 10.05A9 9 0 0 1 4.41 7.16M7.16 4.41A9 9 0 0 1 10.05 3.21"/>
  </Glyph>
);

export const databaseBolt = (props: IconProps = {}) => (
  <Glyph {...props}>
    <ellipse cx="12" cy="5.5" rx="8" ry="3"/>
    <path d="M4 5.5v13c0 1.4 2.5 2.55 6 2.9M20 5.5v2"/>
    <path d="M4 12c0 1.4 2.5 2.55 6 2.9"/>
    <path d="M17.5 11.5 14 16.5h6l-3.5 5"/>
  </Glyph>
);

export const database = (props: IconProps = {}) => (
  <Glyph {...props}>
    <ellipse cx="12" cy="5.5" rx="8" ry="3"/>
    <path d="M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13"/>
    <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/>
  </Glyph>
);

export const divide = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M4.5 12h15"/>
    <circle cx="12" cy="5.75" r="1.25"/>
    <circle cx="12" cy="18.25" r="1.25"/>
    <path d="M12 5.75h.01M12 18.25h.01"/>
  </Glyph>
);

export const doorClosed = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M5.5 19.5V3h13v16.5M2.5 19.5h3M18.5 19.5h3"/>
    <path d="M5.5 19.5h13"/>
    <path d="M15 11.5h.01"/>
  </Glyph>
);

export const doorOpen = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M5.5 19.5V3h13v16.5M2.5 19.5h3M18.5 19.5h3"/>
    <path d="M5.5 3 13 5.5V22l-7.5-2.5"/>
    <path d="M9.75 13h.01"/>
  </Glyph>
);

export const dotCircle = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="12" r="9"/>
    <circle cx="12" cy="12" r="1.25"/>
    <path d="M12 12h.01"/>
  </Glyph>
);

export const download = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 3.5v10.5M7.75 9.75 12 14l4.25-4.25"/>
    <path d="M3.5 15.5 5 20.5h14l1.5-5"/>
  </Glyph>
);

export const driveDownload = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3" y="13.5" width="18" height="7" rx="1.5"/>
    <path d="M6.5 17h5M17.5 17h.01"/>
    <path d="M12 2.5v7.5M8.75 6.75 12 10l3.25-3.25"/>
  </Glyph>
);

export const driveUpload = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3" y="13.5" width="18" height="7" rx="1.5"/>
    <path d="M6.5 17h5M17.5 17h.01"/>
    <path d="M12 10V2.5M8.75 5.75 12 2.5l3.25 3.25"/>
  </Glyph>
);

export const drive = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3" y="13.5" width="18" height="7" rx="1.5"/>
    <path d="M6.5 17h5M17.5 17h.01"/>
    <path d="M3.5 14 6 5h12l2.5 9"/>
  </Glyph>
);

export const droplet = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 2.75C15.5 6.75 18.5 10.25 18.5 14.25a6.5 6.5 0 0 1-13 0C5.5 10.25 8.5 6.75 12 2.75z"/>
    <path d="M9 14.25a3 3 0 0 0 3 3"/>
  </Glyph>
);

export const droplets = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M8.5 7.5C11 10.25 13.5 12.75 13.5 16a5 5 0 0 1-10 0C3.5 12.75 6 10.25 8.5 7.5z"/>
    <path d="M17.5 2.75c1.6 1.9 3.25 3.75 3.25 5.75a3.25 3.25 0 0 1-6.5 0c0-2 1.65-3.85 3.25-5.75z"/>
  </Glyph>
);

export const envelopeKey = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M11.5 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5"/>
    <path d="M3.5 6.5 12 12.5l8.5-6"/>
    <circle cx="14.5" cy="18" r="2.5"/>
    <path d="M17 18h4v2M19 18v1.5"/>
  </Glyph>
);

export const envelope = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2"/>
    <path d="M3.5 6.5 12 12.5l8.5-6"/>
    <path d="M3.5 18.5l6-5M20.5 18.5l-6-5"/>
  </Glyph>
);

export const exit = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 9V3.5h8v17h-8V15"/>
    <path d="M16.5 12h.01"/>
    <path d="M14 12H3.5"/>
    <path d="M7.25 8.25 3.5 12l3.75 3.75"/>
  </Glyph>
);

export const expand = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M13.5 10.5l7-7M14.5 3.5h6v6"/>
    <path d="M10.5 13.5l-7 7M9.5 20.5h-6v-6"/>
  </Glyph>
);

export const eyeStruck = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M2.5 12a10.5 10.5 0 0 1 19 0a10.5 10.5 0 0 1-19 0z"/>
    <circle cx="12" cy="12" r="1.5"/>
    <path d="M12 12h.01"/>
    <path d="M3 3l18 18"/>
  </Glyph>
);

export const eye = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M2.5 12a10.5 10.5 0 0 1 19 0a10.5 10.5 0 0 1-19 0z"/>
    <circle cx="12" cy="12" r="1.5"/>
    <path d="M12 12h.01"/>
  </Glyph>
);

export const fan = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M10.6 9.58C8.5 5.94 10.44 3.14 15.08 3.54C14.96 5.66 13.54 7.77 13.4 9.58zM14.8 12C19 12 20.46 15.08 17.79 18.89C16.02 17.73 14.89 15.45 13.4 14.42zM10.6 14.42C8.5 18.06 5.11 17.79 3.14 13.56C5.03 12.61 7.57 12.78 9.2 12z"/>
    <circle cx="12" cy="12" r="1.5"/>
  </Glyph>
);

export const fastForward = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3 5.25 10.5 12 3 18.75z"/>
    <path d="M13.5 5.25 21 12 13.5 18.75z"/>
  </Glyph>
);

export const film = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2"/>
    <path d="M10 9.5v5l4.5-2.5z"/>
  </Glyph>
);

export const flag = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M5 21V3.5"/>
    <path d="M5 4.5h14l-3.5 4.25L19 13H5"/>
  </Glyph>
);

export const flame = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12.5 2.5c.5 4 6 6 6 11.75a6.75 6.75 0 0 1-13.5 0c0-2.5 1.25-4.25 2.5-5.5.25 1.5 1 2.5 2.25 2.75C9.25 8 10.5 5 12.5 2.5z"/>
  </Glyph>
);

export const flask = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M8.5 3.5h7"/>
    <path d="M10 3.5V10l-5.5 10.5h15L14 10V3.5"/>
    <path d="M7.38 15h9.24"/>
  </Glyph>
);

export const floorplan = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M9.5 20.5h-6v-17h17v17H14"/>
    <path d="M3.5 12.5H7M11.5 12.5h9M12.5 3.5V8"/>
  </Glyph>
);

export const floppy = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M4 5a1.5 1.5 0 0 1 1.5-1.5h11L20 7v11.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5z"/>
    <path d="M8 3.5V8h7V3.5"/>
    <path d="M7.5 20v-6h9v6"/>
  </Glyph>
);

export const fold = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M7 3.5 12 8l5-4.5"/>
    <path d="M4.5 12h15"/>
    <path d="M7 20.5 12 16l5 4.5"/>
  </Glyph>
);

export const folderBranch = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3.5 19.5v-14a1 1 0 0 1 1-1h4.25l2 2.5h8.75a1 1 0 0 1 1 1v11.5a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z"/>
    <path d="M9 10.5V15"/>
    <circle cx="9" cy="16.5" r="1"/>
    <circle cx="15.25" cy="11.5" r="1"/>
    <path d="M9 14.5c0-1.75 2-3 5.25-3"/>
  </Glyph>
);

export const folderOpen = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3.5 19V5.5a1 1 0 0 1 1-1h4.25l2 2.5h7.25a1 1 0 0 1 1 1V10"/>
    <path d="M3.5 19 6.5 10h15l-3 9z"/>
  </Glyph>
);

export const fuelPump = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M4.5 20.5v-15a2 2 0 0 1 2-2h5a2 2 0 0 1 2 2v15"/>
    <path d="M2.5 20.5h13M4.5 10h9"/>
    <path d="M13.5 13h1a2 2 0 0 1 2 2v1.5a2 2 0 0 0 4 0V9L17 5.5"/>
  </Glyph>
);

export const funnel = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3.5 4.5h17l-6.5 7.5v6.5l-4 2v-8.5z"/>
  </Glyph>
);

export const gauge = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M4.21 18.5A9 9 0 1 1 19.79 18.5"/>
    <circle cx="12" cy="14" r="1"/>
    <path d="M12 14l4.25-4.25"/>
  </Glyph>
);

export const generator = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="2.5" y="6.5" width="19" height="12" rx="1.5"/>
    <path d="M6 18.5v2.5M18 18.5v2.5M16 6.5V3h3"/>
    <path d="M12.75 9.25 9.75 12.5h4.5l-3 3.25"/>
  </Glyph>
);

export const glasses = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="2.5" y="9.5" width="8" height="7" rx="3"/>
    <rect x="13.5" y="9.5" width="8" height="7" rx="3"/>
    <path d="M10.5 12c1-1 2-1 3 0-1-1-2-1-3 0z"/>
  </Glyph>
);

export const globe = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="12" r="9"/>
    <ellipse cx="12" cy="12" rx="4" ry="9"/>
    <path d="M3.5 9h17M3.5 15h17"/>
  </Glyph>
);

export const grid = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="2"/>
    <path d="M3.5 9.25h17M3.5 14.75h17M9.25 3.5v17M14.75 3.5v17"/>
  </Glyph>
);

export const grip = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="8.5" cy="5.5" r="1.25"/>
    <circle cx="8.5" cy="12" r="1.25"/>
    <circle cx="8.5" cy="18.5" r="1.25"/>
    <circle cx="15.5" cy="5.5" r="1.25"/>
    <circle cx="15.5" cy="12" r="1.25"/>
    <circle cx="15.5" cy="18.5" r="1.25"/>
    <path d="M8.5 5.5h.01M8.5 12h.01M8.5 18.5h.01M15.5 5.5h.01M15.5 12h.01M15.5 18.5h.01"/>
  </Glyph>
);

export const handset = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M7.05 3.51L10.23 6.7 9.17 9.17A6.08 6.08 0 0 0 14.83 14.83L17.3 13.77 20.49 16.95 18.01 19.42A14.64 14.64 0 0 1 4.58 5.99z"/>
  </Glyph>
);

export const hash = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M10.5 3.5 7.5 20.5M16.5 3.5l-3 17M5.5 9h14M4.5 15h14"/>
  </Glyph>
);

export const history = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M10.61 4.12A8 8 0 1 1 4 12M12.62 1.25 10.61 4.12 13.48 6.13"/>
    <path d="M12 7.75V12h3"/>
  </Glyph>
);

export const house = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M2.5 11.5 12 3.5l9.5 8"/>
    <path d="M5 9.5v11h14v-11"/>
    <path d="M9.75 20.5v-6h4.5v6"/>
  </Glyph>
);

export const hvac = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="2.5" y="3.5" width="19" height="9" rx="2"/>
    <path d="M6.5 8.5h11"/>
    <path d="M7 16c-2 2 1.5 3 0 5M12.5 16c-2 2 1.5 3 0 5M18 16c-2 2 1.5 3 0 5"/>
  </Glyph>
);

export const info = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="12" r="9"/>
    <path d="M10.5 11H12v5.5"/>
    <path d="M12 7.5h.01"/>
  </Glyph>
);

export const inverted = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M2.75 12h11.5"/>
    <circle cx="17.75" cy="12" r="3.5"/>
  </Glyph>
);

export const key = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="7" cy="11" r="4.25"/>
    <path d="M11.25 11H21v4.5M16.5 11v3.5"/>
  </Glyph>
);

export const landscape = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3" y="5" width="18" height="14" rx="2"/>
    <circle cx="8" cy="9.5" r="1.5"/>
    <path d="M3 17l5-5 5 5 3-3 4.5 4.5"/>
  </Glyph>
);

export const layers = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 4 21 9 12 14 3 9z"/>
    <path d="M6 13.33 3 15l9 5 9-5-3-1.67"/>
  </Glyph>
);

export const layout = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3" y="4" width="18" height="16" rx="2"/>
    <path d="M13 4v16M13 11h8"/>
  </Glyph>
);

export const ledger = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="4" y="3" width="16" height="18" rx="2"/>
    <path d="M8.5 3v18"/>
    <path d="M11.5 7.5h5M11.5 11.5h5M11.5 15.5h5"/>
  </Glyph>
);

export const lifebuoy = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="12" r="9"/>
    <circle cx="12" cy="12" r="3.5"/>
    <path d="M11 3.06v5.59M13 3.06v5.59M20.94 11h-5.59M20.94 13h-5.59M13 20.94v-5.59M11 20.94v-5.59M3.06 13h5.59M3.06 11h5.59"/>
  </Glyph>
);

export const lineChart = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3.5 3.5v17h17"/>
    <path d="M7.5 15.5l4-5 3.5 3 5.5-7.5"/>
  </Glyph>
);

export const link = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M8.42 17.97 12.67 13.72A2.75 2.75 0 0 0 8.78 9.83L4.53 14.08A2.75 2.75 0 0 0 8.42 17.97z"/>
    <path d="M15.22 14.17 19.47 9.92A2.75 2.75 0 0 0 15.58 6.03L11.33 10.28A2.75 2.75 0 0 0 15.22 14.17z"/>
  </Glyph>
);

export const listCheck = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3.5 6h17M3.5 12h7M3.5 18h7"/>
    <path d="M13.5 15.25 16 17.75 20.5 12"/>
  </Glyph>
);

export const listFilter = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3.5 6h17M7 12h10M10.5 18h3"/>
  </Glyph>
);

export const listNumbered = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M10.5 6h10M10.5 12h10M10.5 18h10"/>
    <path d="M4 5 5.5 4v4"/>
    <path d="M3.75 10.75a1.5 1.5 0 0 1 2.75.75c0 .75-.75 1.25-2.75 2.5h3"/>
    <path d="M3.75 16.25a1.5 1.5 0 0 1 2.5 1.75 1.5 1.5 0 0 1-2.5 1.75"/>
  </Glyph>
);

export const listPlus = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3.5 6h17M3.5 12h7M3.5 18h7"/>
    <path d="M17 11.5v7M13.5 15h7"/>
  </Glyph>
);

export const listX = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3.5 6h17M3.5 12h7M3.5 18h7"/>
    <path d="M14.25 12.25l5.5 5.5M19.75 12.25l-5.5 5.5"/>
  </Glyph>
);

export const list = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M10.5 6h10M10.5 12h10M10.5 18h10"/>
    <path d="M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>
  </Glyph>
);

export const lock = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M5.5 11h13v4a6.5 6.5 0 0 1-13 0z"/>
    <path d="M8.5 11V6.5a3.5 3.5 0 0 1 7 0V11"/>
    <path d="M12 14.75v2"/>
  </Glyph>
);

export const magnifierFrame = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3.5 7.5v-2a2 2 0 0 1 2-2h2M16.5 3.5h2a2 2 0 0 1 2 2v2M20.5 16.5v2a2 2 0 0 1-2 2h-2M7.5 20.5h-2a2 2 0 0 1-2-2v-2"/>
    <circle cx="11" cy="11" r="3.5"/>
    <path d="M13.5 13.5l3 3"/>
  </Glyph>
);

export const magnifier = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="10.5" cy="10.5" r="6.5"/>
    <path d="M15.25 15.25 20.5 20.5"/>
  </Glyph>
);

export const mapMarker = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 21c-4.5-4.25-7-7.75-7-11.5a7 7 0 0 1 14 0c0 3.75-2.5 7.25-7 11.5z"/>
    <circle cx="12" cy="9.5" r="2.5"/>
  </Glyph>
);

export const menu = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M4.5 6h15M4.5 12h15M4.5 18h15"/>
  </Glyph>
);

export const merge = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="6.5" cy="5" r="2.25"/>
    <circle cx="17.5" cy="5" r="2.25"/>
    <circle cx="12" cy="19" r="2.25"/>
    <path d="M6.5 7.25V8a5.5 5.5 0 0 0 11 0v-.75"/>
    <path d="M12 13.5v3.25"/>
  </Glyph>
);

export const minus = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M4.5 12h15"/>
  </Glyph>
);

export const monitor = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3" y="3.5" width="18" height="13" rx="2"/>
    <path d="M12 16.5V19M7 20.75C8.25 19.6 9.9 19 12 19s3.75.6 5 1.75"/>
    <path d="M7 10.5l3-3"/>
  </Glyph>
);

export const moon = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>
  </Glyph>
);

export const more = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="5.5" r="1.25"/>
    <circle cx="12" cy="12" r="1.25"/>
    <circle cx="12" cy="18.5" r="1.25"/>
    <path d="M12 5.5h.01M12 12h.01M12 18.5h.01"/>
  </Glyph>
);

export const morse = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3" y="17" width="18" height="3" rx="1"/>
    <circle cx="17.5" cy="11.5" r="2"/>
    <path d="M5 15l10.5-3M8 17v-2.5M5 5.5h.01M9.5 5.5h5M19 5.5h.01"/>
  </Glyph>
);

export const network = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3 12h18"/>
    <path d="M6.5 8.5V12M17.5 8.5V12M12 12v3.5"/>
    <circle cx="6.5" cy="6" r="2.5"/>
    <circle cx="17.5" cy="6" r="2.5"/>
    <circle cx="12" cy="18" r="2.5"/>
  </Glyph>
);

export const notEqual = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3 8h18M3 16h18M7 21 17 3"/>
  </Glyph>
);

export const overcast = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path class="ws-icon-sun" d="M6.12 10.99A3.5 3.5 0 0 1 11.78 6.88"/>
    <path class="ws-icon-sun" d="M9 2v1.5M2 9h1.5M4.05 4.05l1.06 1.06M13.95 4.05l-1.06 1.06M3.75 13.65l1.06-1.06"/>
    <path class="ws-icon-cloud" d="M8.5 21a3.5 3.5 0 0 1-.5-6.96A4.75 4.75 0 0 1 17.2 12.5a4.25 4.25 0 0 1 .3 8.5z"/>
  </Glyph>
);

export const pageCode = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M14 3H6v18h12V7z"/>
    <path d="M14 3v4h4"/>
    <path d="M10.25 11.25 8.5 14l1.75 2.75M13.75 11.25 15.5 14l-1.75 2.75"/>
  </Glyph>
);

export const pageDiff = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M14 3H6v18h12V7z"/>
    <path d="M14 3v4h4"/>
    <path d="M12 8.75v4.5M9.5 11h5M9.5 17.5h5"/>
  </Glyph>
);

export const pageDown = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M14 3H6v18h12V7z"/>
    <path d="M14 3v4h4"/>
    <path d="M12 10.5v7M9.25 14.75 12 17.5l2.75-2.75"/>
  </Glyph>
);

export const pagePlus = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M14 3H6v18h12V7z"/>
    <path d="M14 3v4h4"/>
    <path d="M12 11v6M9 14h6"/>
  </Glyph>
);

export const pageUp = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M14 3H6v18h12V7z"/>
    <path d="M14 3v4h4"/>
    <path d="M12 17.5v-7M9.25 13.25 12 10.5l2.75 2.75"/>
  </Glyph>
);

export const pageX = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M14 3H6v18h12V7z"/>
    <path d="M14 3v4h4"/>
    <path d="M9.75 11.75l4.5 4.5M14.25 11.75l-4.5 4.5"/>
  </Glyph>
);

export const page = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M14 3H6v18h12V7z"/>
    <path d="M14 3v4h4"/>
    <path d="M9 12.5h6M9 16.5h4"/>
  </Glyph>
);

export const palette = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 4C6.5 4 2.5 7.5 2.5 12s4 8 9 8c2 0 2.75-1.25 2.25-2.75s.25-2.75 2-2.75h2.25c2 0 3.5-1 3.5-3C21.5 7 17.5 4 12 4z"/>
    <path d="M7 12h.01M10.25 8.25h.01M15.5 8.75h.01"/>
  </Glyph>
);

export const paperclip = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M13 8.5v7.5a1.75 1.75 0 0 1-3.5 0V6.25a2.75 2.75 0 0 1 5.5 0V16.5a4.25 4.25 0 0 1-8.5 0V9"/>
  </Glyph>
);

export const pause = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="6.25" y="4.75" width="3.75" height="14.5" rx="1"/>
    <rect x="14" y="4.75" width="3.75" height="14.5" rx="1"/>
  </Glyph>
);

export const penNib = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="8.5" y="2.5" width="7" height="4.5" rx="1"/>
    <path d="M9 7 6 13l6 8.5 6-8.5-3-6"/>
    <path d="M12 21v-7"/>
    <circle cx="12" cy="12.5" r="1"/>
  </Glyph>
);

export const pencil = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M15.5 5 19 8.5 9.5 18 4.5 19.5 6 14.5z"/>
    <path d="M13.5 7l3.5 3.5"/>
  </Glyph>
);

export const pinStruck = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M13.77 4.58 19.42 10.23"/>
    <path d="M14.83 5.64 10.94 9.53 5.64 10.59 13.41 18.36 14.47 13.06 18.36 9.17z"/>
    <path d="M9.53 14.47 4.58 19.42"/>
    <path d="M3 3l18 18"/>
  </Glyph>
);

export const pin = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M13.77 4.58 19.42 10.23"/>
    <path d="M14.83 5.64 10.94 9.53 5.64 10.59 13.41 18.36 14.47 13.06 18.36 9.17z"/>
    <path d="M9.53 14.47 4.58 19.42"/>
  </Glyph>
);

export const playCircle = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="12" r="9"/>
    <path d="M10 8 16.25 12 10 16z"/>
  </Glyph>
);

export const play = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M7.5 4.75 19 12 7.5 19.25z"/>
  </Glyph>
);

export const plug = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M9 7.5V3.5M15 7.5V3.5"/>
    <path d="M6 7.5h12v3a6 6 0 0 1-12 0z"/>
    <path d="M12 16.5v5"/>
  </Glyph>
);

export const plus = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 4.5v15M4.5 12h15"/>
  </Glyph>
);

export const portico = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3 9.5 12 4l9 5.5z"/>
    <path d="M7 12.5V20M12 12.5V20M17 12.5V20"/>
    <path d="M3 20h18"/>
  </Glyph>
);

export const powerStruck = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 3v8"/>
    <path d="M7.41 6.45A8 8 0 1 0 16.59 6.45"/>
    <path d="M3 3l18 18"/>
  </Glyph>
);

export const power = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 3v8"/>
    <path d="M7.41 6.45A8 8 0 1 0 16.59 6.45"/>
  </Glyph>
);

export const pullRequest = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="5.5" cy="18.5" r="2.25"/>
    <path d="M5.5 16.25V13a5 5 0 0 1 5-5H15M12 5l3 3-3 3"/>
    <path d="M19.5 3.5v17"/>
  </Glyph>
);

export const pulse = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M2.5 12.5H6l1.25-2 1.25 2H10l2-8.5 2.5 16 2-7.5h5"/>
  </Glyph>
);

export const pump = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M15.48 10A6.5 6.5 0 1 1 10 7H20.5V10z"/>
    <circle cx="10" cy="13.5" r="1.75"/>
  </Glyph>
);

export const pylonLarge = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M5.5 21.5 11 2.5h2l5.5 19"/>
    <path d="M5 8V6h14v2M2.5 13v-2h19v2"/>
    <path d="M9 13.5 18.5 21.5M15 13.5 5.5 21.5"/>
  </Glyph>
);

export const pylon = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M4.5 21.5 12 2.5l7.5 19"/>
    <path d="M3 9.5v-2h18v2"/>
    <path d="M8.5 12.5 18.5 20M15.5 12.5 5.5 20"/>
  </Glyph>
);

export const questionCircle = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="12" r="9"/>
    <path d="M8.75 9.25C8.75 7.5 10 6.5 12 6.5s3.25 1 3.25 2.75c0 2.25-3.25 2-3.25 4"/>
    <path d="M12 16.5h.01"/>
  </Glyph>
);

export const radar = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="12" r="9"/>
    <path d="M12 12 17.79 5.11"/>
    <path d="M11.17 7.27A4.8 4.8 0 0 0 8.91 15.68"/>
    <circle cx="14.75" cy="15.75" r="1"/>
  </Glyph>
);

export const redo = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M13.39 4.12A8 8 0 1 0 20 12M11.38 1.25 13.39 4.12 10.52 6.13"/>
  </Glyph>
);

export const refresh = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M5.07 16A8 8 0 0 1 17.14 5.87M16.84 2.38 17.14 5.87 13.66 6.18"/>
    <path d="M18.93 8A8 8 0 0 1 6.86 18.13M7.16 21.62 6.86 18.13 10.34 17.82"/>
  </Glyph>
);

export const remoteAccount = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 4H5a2 2 0 0 0-2 2v12.5a2 2 0 0 0 2 2h12.5a2 2 0 0 0 2-2V12"/>
    <path d="M14.5 9.5l6-6M15.5 3.5h5v5"/>
    <circle cx="9.5" cy="11" r="2"/>
    <path d="M5.25 20.5a4.25 4.25 0 0 1 8.5 0"/>
  </Glyph>
);

export const rewind = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M21 5.25 13.5 12 21 18.75z"/>
    <path d="M10.5 5.25 3 12 10.5 18.75z"/>
  </Glyph>
);

export const robot = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M9 3.5h6M12 3.5V8"/>
    <rect x="4" y="8" width="16" height="12.5" rx="3"/>
    <path d="M9 13h.01M15 13h.01"/>
    <path d="M9.5 16.75h5"/>
  </Glyph>
);

export const ruler = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="2.5" y="7.5" width="19" height="9" rx="1"/>
    <path d="M7.25 7.5v3M12 7.5v4.5M16.75 7.5v3"/>
  </Glyph>
);

export const safe = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3" y="3.5" width="18" height="15.5" rx="2"/>
    <path d="M7 19v1.5M17 19v1.5"/>
    <circle cx="10.5" cy="11.25" r="3.5"/>
    <path d="M10.5 11.25h.01"/>
    <path d="M17 8.5v5.5"/>
  </Glyph>
);

export const schemeSystem = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3" y="4" width="18" height="12" rx="1.5"/>
    <path d="M10 16l-1 4h6l-1-4"/>
  </Glyph>
);

export const seal = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M13.6 3.96A1.8 1.8 0 0 1 16.56 5.18 1.8 1.8 0 0 1 18.82 7.44 1.8 1.8 0 0 1 20.04 10.4 1.8 1.8 0 0 1 20.04 13.6 1.8 1.8 0 0 1 18.82 16.56 1.8 1.8 0 0 1 16.56 18.82 1.8 1.8 0 0 1 13.6 20.04 1.8 1.8 0 0 1 10.4 20.04 1.8 1.8 0 0 1 7.44 18.82 1.8 1.8 0 0 1 5.18 16.56 1.8 1.8 0 0 1 3.96 13.6 1.8 1.8 0 0 1 3.96 10.4 1.8 1.8 0 0 1 5.18 7.44 1.8 1.8 0 0 1 7.44 5.18 1.8 1.8 0 0 1 10.4 3.96 1.8 1.8 0 0 1 13.6 3.96z"/>
    <circle cx="12" cy="12" r="4"/>
  </Glyph>
);

export const send = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3.5 4.5 20.5 12 3.5 19.5 7 12z"/>
    <path d="M7 12h6"/>
  </Glyph>
);

export const server = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3" y="4.5" width="18" height="15" rx="1.5"/>
    <path d="M3 12h18"/>
    <path d="M6.5 8.25h5M6.5 15.75h5"/>
    <path d="M15 8.25h.01M17.5 8.25h.01M15 15.75h.01M17.5 15.75h.01"/>
  </Glyph>
);

export const shapes = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3.5" y="3.5" width="7" height="7" rx="1"/>
    <circle cx="17" cy="7" r="3.5"/>
    <path d="M12 13.5 16.5 20.5h-9z"/>
  </Glyph>
);

export const shieldBang = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 3 19.5 6v5.5c0 4.5-3 7.75-7.5 9.5-4.5-1.75-7.5-5-7.5-9.5V6z"/>
    <path d="M12 7.5v5"/>
    <path d="M12 16h.01"/>
  </Glyph>
);

export const shieldCheck = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 3 19.5 6v5.5c0 4.5-3 7.75-7.5 9.5-4.5-1.75-7.5-5-7.5-9.5V6z"/>
    <path d="M8.5 12 11 14.5l4.5-5"/>
  </Glyph>
);

export const shield = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 3 19.5 6v5.5c0 4.5-3 7.75-7.5 9.5-4.5-1.75-7.5-5-7.5-9.5V6z"/>
  </Glyph>
);

export const shortRange = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="2.5" y="5.5" width="3.5" height="13" rx="1"/>
    <rect x="18" y="5.5" width="3.5" height="13" rx="1"/>
    <path d="M9.25 9a6 6 0 0 1 0 6M14.75 9a6 6 0 0 0 0 6"/>
  </Glyph>
);

export const shuffle = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3.5 7H7c4 0 6 10 10 10h3.5M3.5 17H7c4 0 6-10 10-10h3.5"/>
    <path d="M18 4.5 20.5 7 18 9.5M18 14.5l2.5 2.5-2.5 2.5"/>
  </Glyph>
);

export const sidebarClose = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3" y="4" width="18" height="16" rx="2"/>
    <path d="M9 4v16"/>
    <path d="M16.5 9l-3 3 3 3"/>
  </Glyph>
);

export const sidebar = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3" y="4" width="18" height="16" rx="2"/>
    <path d="M9 4v16"/>
  </Glyph>
);

export const signal = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M4 19.5v-2.5M9.33 19.5V13M14.67 19.5V9M20 19.5V4.5"/>
  </Glyph>
);

export const skipBack = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M19 4.75 8.5 12 19 19.25z"/>
    <path d="M4.5 4.75v14.5z"/>
  </Glyph>
);

export const skipForward = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M5 4.75 15.5 12 5 19.25z"/>
    <path d="M19.5 4.75v14.5z"/>
  </Glyph>
);

export const slashSquare = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="2"/>
    <path d="M15.5 8.5l-7 7"/>
  </Glyph>
);

export const sliders = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3.5 7.5H13M18 7.5h2.5"/>
    <circle cx="15.5" cy="7.5" r="2.5"/>
    <path d="M3.5 16.5H6M11 16.5h9.5"/>
    <circle cx="8.5" cy="16.5" r="2.5"/>
  </Glyph>
);

export const snowflake = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 2.75 12 21.25M20.01 7.38 3.99 16.62M3.99 7.38 20.01 16.63"/>
    <path d="M9.95 4.57 12 6 14.05 4.57M4.54 10.06 6.8 9 6.59 6.51M6.59 17.49 6.8 15 4.54 13.94M14.05 19.43 12 18 9.95 19.43M19.46 13.94 17.2 15 17.41 17.49M17.41 6.51 17.2 9 19.46 10.06"/>
  </Glyph>
);

export const solenoid = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3" y="6.5" width="12" height="11" rx="1.5"/>
    <path d="M6 17.5L8 6.5M10 17.5L12 6.5M15 12h6M21 9v6"/>
  </Glyph>
);

export const sparkles = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M10 5.5c.9 4.6 2.9 6.6 7.5 7.5-4.6.9-6.6 2.9-7.5 7.5-.9-4.6-2.9-6.6-7.5-7.5 4.6-.9 6.6-2.9 7.5-7.5z"/>
    <path d="M19 3v5M16.5 5.5h5"/>
    <path d="M19.5 19.5h.01"/>
  </Glyph>
);

export const speakerX = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M4 9.5h3L11 6v12l-4-3.5H4z"/>
    <path d="M15.5 9.5l5 5M20.5 9.5l-5 5"/>
  </Glyph>
);

export const speaker = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M4 9.5h3L11 6v12l-4-3.5H4z"/>
    <path d="M14.5 9.5a3.5 3.5 0 0 1 0 5M17 6.5a7.5 7.5 0 0 1 0 11"/>
  </Glyph>
);

export const speechBubble = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3 4h18v13H10l-5 4v-4H3z"/>
    <path d="M7.5 8.5h9M7.5 12.5h5"/>
  </Glyph>
);

export const spinner = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3.36 9.48A9 9 0 0 1 20.64 9.48M20.64 14.52A9 9 0 0 1 3.36 14.52"/>
  </Glyph>
);

export const star = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 3.25 14.68 9.06 21.04 9.81 16.34 14.16 17.58 20.44 12 17.31 6.42 20.44 7.66 14.16 2.96 9.81 9.32 9.06z"/>
  </Glyph>
);

export const stethoscope = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M5.5 3.5H4.75v5a4 4 0 0 0 8 0v-5H12"/>
    <path d="M8.75 12.5v2.5a4.75 4.75 0 0 0 9.5 0v-1"/>
    <circle cx="18.25" cy="11.5" r="2.5"/>
  </Glyph>
);

export const stopCircle = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="12" r="9"/>
    <rect x="8.5" y="8.5" width="7" height="7" rx="1"/>
  </Glyph>
);

export const stop = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="5.5" y="5.5" width="13" height="13" rx="2"/>
  </Glyph>
);

export const sun = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle class="ws-icon-sun" cx="12" cy="12" r="4.25"/>
    <path class="ws-icon-sun" d="M12 3v3.25M12 17.75V21M3 12h3.25M17.75 12H21M5.64 5.64l2.3 2.3M16.06 16.06l2.3 2.3M18.36 5.64l-2.3 2.3M7.94 16.06l-2.3 2.3"/>
  </Glyph>
);

export const swapVertical = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M16.5 8 16.5 20.5"/>
    <path d="M20.5 16.5 16.5 20.5 12.5 16.5"/>
    <path d="M7.5 16 7.5 3.5"/>
    <path d="M3.5 7.5 7.5 3.5 11.5 7.5"/>
  </Glyph>
);

export const swap = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M8 7.5 20.5 7.5"/>
    <path d="M16.5 3.5 20.5 7.5 16.5 11.5"/>
    <path d="M16 16.5 3.5 16.5"/>
    <path d="M7.5 20.5 3.5 16.5 7.5 12.5"/>
  </Glyph>
);

export const switchboard = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="4" y="3" width="16" height="18" rx="1.5"/>
    <path d="M4 15h16M8 7.5v3.5M12 7.5v3.5M16 7.5v3.5"/>
  </Glyph>
);

export const target = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M13.87 3.2A9 9 0 1 0 20.8 10.13"/>
    <path d="M12 7.5A4.5 4.5 0 1 0 16.5 12"/>
    <path d="M12 12l5.5-5.5M17.5 6.5V3.5M17.5 6.5h3"/>
  </Glyph>
);

export const terminal = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3" y="4" width="18" height="16" rx="2"/>
    <path d="M7 9.5l3 2.5-3 2.5"/>
    <path d="M12.5 15h4.5"/>
  </Glyph>
);

export const textSelect = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3.5 7V5.5a2 2 0 0 1 2-2H7M17 3.5h1.5a2 2 0 0 1 2 2V7M20.5 17v1.5a2 2 0 0 1-2 2H17M7 20.5H5.5a2 2 0 0 1-2-2V17"/>
    <path d="M10.5 3.5h3M20.5 10.5v3M13.5 20.5h-3M3.5 13.5v-3"/>
    <path d="M8.5 9.5v-1h7v1M12 8.5v7"/>
  </Glyph>
);

export const text = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M5 7V4.5h14V7"/>
    <path d="M12 4.5v15"/>
    <path d="M9.5 19.5h5"/>
  </Glyph>
);

export const thermometerCold = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M4.5 13V5.25a2.5 2.5 0 0 1 5 0V13a4.5 4.5 0 1 1-5 0z"/>
    <path d="M7 14.5v2.25"/>
    <path d="M17 3.5 17 11.5M20.46 5.5 13.54 9.5M13.54 5.5 20.46 9.5"/>
  </Glyph>
);

export const thermometerHot = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M4.5 13V5.25a2.5 2.5 0 0 1 5 0V13a4.5 4.5 0 1 1-5 0z"/>
    <path d="M7 6v10.75"/>
    <circle class="ws-icon-sun" cx="17" cy="7.5" r="1.75"/>
    <path class="ws-icon-sun" d="M17 2.75h.01M21.75 7.5h.01M17 12.25h.01M12.25 7.5h.01M20.36 4.14h.01M20.36 10.86h.01M13.64 10.86h.01M13.64 4.14h.01"/>
  </Glyph>
);

export const thermometer = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M4.5 13V5.25a2.5 2.5 0 0 1 5 0V13a4.5 4.5 0 1 1-5 0z"/>
    <path d="M7 10v6.75"/>
    <path d="M13.5 5.5h6M13.5 9.5h3.5M13.5 13.5h6"/>
  </Glyph>
);

export const tiles = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/>
    <rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/>
    <rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/>
    <rect x="14" y="14" width="6.5" height="6.5" rx="1"/>
  </Glyph>
);

export const timer = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="13.5" r="7.5"/>
    <path d="M10 2.5h4M12 2.5V6M12 13.5V10M18.5 6.5l-1.3 1.3"/>
  </Glyph>
);

export const toggleOff = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="2.5" y="6.5" width="19" height="11" rx="5.5"/>
    <circle cx="8" cy="12" r="2.5"/>
  </Glyph>
);

export const toggleOn = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="2.5" y="6.5" width="19" height="11" rx="5.5"/>
    <circle cx="16" cy="12" r="2.5"/>
  </Glyph>
);

export const trash = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M4 6.5h16"/>
    <path d="M9.5 6.5v-2h5v2"/>
    <path d="M6 6.5 7 20h10l1-13.5"/>
    <path d="M10 10.5v6M14 10.5v6"/>
  </Glyph>
);

export const tunnel = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3.5 20v-8a8.5 8.5 0 0 1 17 0v8"/>
    <path d="M8.5 20v-7a3.5 3.5 0 0 1 7 0v7"/>
    <path d="M2.5 20h19"/>
  </Glyph>
);

export const undo = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M10.61 4.12A8 8 0 1 1 4 12M12.62 1.25 10.61 4.12 13.48 6.13"/>
  </Glyph>
);

export const unfold = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M7 8l5-4.5L17 8"/>
    <path d="M4.5 12h15"/>
    <path d="M7 16l5 4.5 5-4.5"/>
  </Glyph>
);

export const unlink = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M10.5 15.89 8.42 17.97A2.75 2.75 0 0 1 4.53 14.08L6.61 12"/>
    <path d="M13.5 8.11 15.58 6.03A2.75 2.75 0 0 1 19.47 9.92L17.39 12"/>
    <path d="M7 5.5l1.75 1.75M15.25 16.75 17 18.5"/>
  </Glyph>
);

export const unlock = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M5.5 11h13v4a6.5 6.5 0 0 1-13 0z"/>
    <path d="M8.5 11V6.5a3.5 3.5 0 0 1 6.8-1.2"/>
    <path d="M12 14.75v2"/>
  </Glyph>
);

export const unplug = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M10.94 8.82 13.77 5.99M15.18 13.06 18.01 10.23"/>
    <path d="M8.82 6.7 17.3 15.18 15.18 17.3A6 6 0 0 1 6.7 8.82z"/>
    <path d="M6.7 17.3 4.93 19.07"/>
    <path d="M15.18 3.87 20.13 8.82"/>
  </Glyph>
);

export const upload = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 14V3.5M7.75 7.75 12 3.5l4.25 4.25"/>
    <path d="M3.5 15.5 5 20.5h14l1.5-5"/>
  </Glyph>
);

export const wand = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M15 3c.72 3.68 2.32 5.28 6 6-3.68.72-5.28 2.32-6 6-.72-3.68-2.32-5.28-6-6 3.68-.72 5.28-2.32 6-6z"/>
    <path d="M3.5 20.5 9.5 14.5"/>
    <path d="M5.5 5.5h.01M18.5 18.5h.01"/>
  </Glyph>
);

export const waves = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3 6.5c3-3 6-3 9 0s6 3 9 0M3 12c3-3 6-3 9 0s6 3 9 0M3 17.5c3-3 6-3 9 0s6 3 9 0"/>
  </Glyph>
);

export const wind = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M3 8.5h8a2.75 2.75 0 1 0-2.75-2.75"/>
    <path d="M3 13h15a3 3 0 1 0-3-3"/>
    <path d="M6.5 17.5h7"/>
  </Glyph>
);

export const window = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="3" y="4" width="18" height="16" rx="2"/>
    <path d="M3 10h18"/>
    <path d="M6.75 7h.01M10.25 7h.01"/>
  </Glyph>
);

export const wirelessStruck = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 18.5h.01"/>
    <path d="M9.17 15.67A4 4 0 0 1 14.83 15.67M6.34 12.84A8 8 0 0 1 17.66 12.84M3.51 10.01A12 12 0 0 1 20.49 10.01"/>
    <path d="M3 3l18 18"/>
  </Glyph>
);

export const wireless = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M12 18.5h.01"/>
    <path d="M9.17 15.67A4 4 0 0 1 14.83 15.67M6.34 12.84A8 8 0 0 1 17.66 12.84M3.51 10.01A12 12 0 0 1 20.49 10.01"/>
  </Glyph>
);

export const workflow = (props: IconProps = {}) => (
  <Glyph {...props}>
    <rect x="2.5" y="3.5" width="6" height="6" rx="1"/>
    <path d="M8.5 6.5H12v11h3.5"/>
    <rect x="15.5" y="14.5" width="6" height="6" rx="1"/>
  </Glyph>
);

export const wrench = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M17.46 3.36 13.91 6.91 17.09 10.09 20.64 6.54A5.5 5.5 0 0 1 13.54 13.64L7.19 19.99A2.25 2.25 0 0 1 4.01 16.81L10.36 10.46A5.5 5.5 0 0 1 17.46 3.36z"/>
  </Glyph>
);

export const xCircle = (props: IconProps = {}) => (
  <Glyph {...props}>
    <circle cx="12" cy="12" r="9"/>
    <path d="M9 9l6 6M15 9l-6 6"/>
  </Glyph>
);

export const x = (props: IconProps = {}) => (
  <Glyph {...props}>
    <path d="M5.5 5.5l13 13M18.5 5.5l-13 13"/>
  </Glyph>
);
