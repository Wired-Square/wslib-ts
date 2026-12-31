import { deepEqual, equal, ok } from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { dark, groups, light } from "../src/tokens.ts";

type Defaults = { light: string; dark?: string };

const json: Record<string, Defaults> = JSON.parse(readFileSync(new URL("../dist/tokens.json", import.meta.url), "utf8"));
const values = (scheme: keyof Defaults) =>
  Object.fromEntries(Object.entries(json).filter(([, token]) => token[scheme]).map(([name, token]) => [name, token[scheme]]));

test("tokens.json gives each token in groups its light value, and its dark one where it has one", () => {
  const source = groups.flatMap((group) => Object.entries(group.tokens) as [string, Defaults][]);
  deepEqual(json, Object.fromEntries(source.map(([name, { light, dark }]) => [name, dark ? { light, dark } : { light }])));
});

function contrast(a: string, b: string) {
  const luminance = (hex: string) => {
    const [r, g, bl] = [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r! + 0.7152 * g! + 0.0722 * bl!;
  };
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high! + 0.05) / (low! + 0.05);
}

test("subtle text is quieter than muted, and still meets WCAG AA on the page and a surface in both schemes", () => {
  for (const scheme of [light, { ...light, ...dark }]) {
    for (const ground of [scheme["--app-bg"], scheme["--app-surface"]]) {
      const subtle = contrast(scheme["--app-text-subtle"], ground);
      ok(subtle >= 4.5 && subtle < contrast(scheme["--app-text-muted"], ground), `${scheme["--app-text-subtle"]} on ${ground}: ${subtle}`);
    }
  }
});

test("caps tracking and the 2xl and 3xl steps are tokens with light defaults only", () => {
  deepEqual(
    Object.fromEntries(Object.entries(json).filter(([name]) => /^--app-(caps-tracking|(font-size|line-height)-[23]xl)$/.test(name))),
    {
      "--app-caps-tracking": { light: "0.06em" },
      "--app-font-size-2xl": { light: "1.0625rem" },
      "--app-line-height-2xl": { light: "1.5rem" },
      "--app-font-size-3xl": { light: "1.25rem" },
      "--app-line-height-3xl": { light: "1.75rem" },
    },
  );
});

test("a battery gauge's mark is the same in both schemes, 85 tokens in all", () => {
  deepEqual(json["--app-gauge-mark"], { light: "#ffffff" });
  deepEqual(json["--app-gauge-mark-edge"], { light: "#1a1f24" });
  equal(Object.keys(json).length, 85);
});

test("light and dark hold the same values as tokens.json", () => {
  deepEqual(light, values("light"));
  deepEqual(dark, values("dark"));
});
