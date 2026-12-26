import { expect, test } from "vitest";

import { hexToHueSaturation, hueSaturationToHex, normaliseHex } from "../src/colour";

const primaries = [
  [0, "#ff0000"],
  [60, "#ffff00"],
  [120, "#00ff00"],
  [180, "#00ffff"],
  [240, "#0000ff"],
  [300, "#ff00ff"],
] as const;

test("the six primaries and white map both ways", () => {
  for (const [hue, hex] of primaries) {
    expect(hueSaturationToHex(hue, 1)).toBe(hex);
    expect(hexToHueSaturation(hex)).toEqual({ hue, saturation: 1 });
  }
  expect(hueSaturationToHex(200, 0)).toBe("#ffffff");
  expect(hexToHueSaturation("#ffffff")).toEqual({ hue: 0, saturation: 0 });
});

test("a full-value colour comes back as itself", () => {
  for (const hex of ["#ff8000", "#80ff00", "#00c4ff", "#7f3fff", "#ff99cc", "#e6fff2"]) {
    const { hue, saturation } = hexToHueSaturation(hex)!;
    expect(hueSaturationToHex(hue, saturation)).toBe(hex);
  }
});

test("a colour below full value gives its hue and saturation, its value discarded", () => {
  const dim = hexToHueSaturation("#804040")!;
  expect(dim.hue).toBe(0);
  expect(dim.saturation).toBeCloseTo(0.5);
  expect(hexToHueSaturation("#000000")).toEqual({ hue: 0, saturation: 0 });
  expect(hexToHueSaturation("#336699")!.hue).toBeCloseTo(210);
});

test("hue wraps and saturation clamps", () => {
  expect(hueSaturationToHex(360, 1)).toBe("#ff0000");
  expect(hueSaturationToHex(-120, 1)).toBe("#0000ff");
  expect(hueSaturationToHex(480, 1)).toBe("#00ff00");
  expect(hueSaturationToHex(0, 2)).toBe("#ff0000");
  expect(hueSaturationToHex(0, -1)).toBe("#ffffff");
});

test("a whole six-digit hex is read in any case, with or without its hash, and anything else is refused", () => {
  expect(hexToHueSaturation("00FF00")).toEqual({ hue: 120, saturation: 1 });
  expect(normaliseHex("#ABCdef")).toBe("#abcdef");
  expect(normaliseHex("abcdef")).toBe("#abcdef");
  for (const bad of ["", "#", "#fff", "#ff00", "#ff00000", "ff00zz", "##ff0000", "red", "#ff0000ff"]) {
    expect(normaliseHex(bad), bad).toBeUndefined();
    expect(hexToHueSaturation(bad), bad).toBeUndefined();
  }
});
