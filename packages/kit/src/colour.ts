const WHOLE_HEX = /^#?([0-9a-f]{6})$/i;

/** A whole six-digit hex, with or without `#`, as lower-case `#rrggbb`; otherwise `undefined`. */
export function normaliseHex(text: string): string | undefined {
  const digits = WHOLE_HEX.exec(text.trim())?.[1];
  return digits && `#${digits.toLowerCase()}`;
}

/** A hex colour's HSV hue in degrees and saturation from 0 to 1, its value discarded. */
export function hexToHueSaturation(hex: string): { hue: number; saturation: number } | undefined {
  const digits = normaliseHex(hex);
  if (!digits) return undefined;
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(digits.slice(at, at + 2), 16) / 255) as [number, number, number];
  const max = Math.max(r, g, b);
  const span = max - Math.min(r, g, b);
  if (span === 0) return { hue: 0, saturation: 0 };
  const sector = max === r ? (g - b) / span : max === g ? (b - r) / span + 2 : (r - g) / span + 4;
  return { hue: (sector * 60 + 360) % 360, saturation: span / max };
}

/** The colour at `hue` degrees and `saturation` from 0 to 1, at full HSV value, as lower-case `#rrggbb`. */
export function hueSaturationToHex(hue: number, saturation: number): string {
  const s = Math.min(1, Math.max(0, saturation));
  const h = (((hue % 360) + 360) % 360) / 60;
  const channel = (n: number) => {
    const k = (n + h) % 6;
    const level = 1 - s * Math.max(0, Math.min(k, 4 - k, 1));
    return Math.round(level * 255).toString(16).padStart(2, "0");
  };
  return `#${channel(5)}${channel(3)}${channel(1)}`;
}
