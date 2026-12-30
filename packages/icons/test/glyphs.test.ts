import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "vitest";

import { ICON_NAMES } from "../src/index";

const root = join(import.meta.dirname, "..");
const ROOT_ATTRIBUTES =
  'xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" style="stroke-width: var(--icon-stroke, 2)" stroke-linecap="round" stroke-linejoin="round"';
const GEOMETRY = new Set(["d", "cx", "cy", "r", "rx", "ry", "x", "y", "width", "height"]);
const PART = /^stroke: var\(--icon-[a-z]+(-[a-z]+)*, currentColor\)$/;

const sources = readdirSync(join(root, "glyphs")).map((file) => ({
  name: file.replace(/\.svg$/, ""),
  doc: new DOMParser().parseFromString(readFileSync(join(root, "glyphs", file), "utf8"), "image/svg+xml"),
}));

test("ICON_NAMES lists every source glyph, and only those", () => {
  expect([...ICON_NAMES].sort()).toEqual(sources.map(({ name }) => name).sort());
  expect(ICON_NAMES.every((name) => /^[a-z]+(-[a-z]+)*$/.test(name))).toBe(true);
});

test.each(sources)("$name is on the 24 grid with the one overridable stroke, and its shapes carry geometry and a colour part alone", ({ doc }) => {
  const svg = doc.documentElement;
  expect(svg.tagName).toBe("svg");
  expect([...svg.attributes].map(({ name, value }) => `${name}="${value}"`).join(" ")).toBe(ROOT_ATTRIBUTES);
  const shapes = [...svg.querySelectorAll("*")];
  expect(shapes.length).toBeGreaterThan(0);
  for (const shape of shapes) {
    expect(["path", "circle", "rect", "ellipse"]).toContain(shape.tagName);
    for (const { name, value } of shape.attributes) {
      if (name === "style") expect(value).toMatch(PART);
      else expect(GEOMETRY).toContain(name);
    }
  }
});

test("every --icon- colour part falls back to currentColor", () => {
  const raw = readdirSync(join(root, "glyphs")).map((file) => readFileSync(join(root, "glyphs", file), "utf8")).join("\n");
  const colours = [...raw.matchAll(/var\((--icon-[a-z-]+)([^)]*)\)/g)].filter(([, name]) => name !== "--icon-stroke");
  expect(new Set(colours.map(([, name]) => name))).toEqual(new Set(["--icon-sun", "--icon-cloud"]));
  for (const [, , fallback] of colours) expect(fallback).toBe(", currentColor");
});

const turns = {
  half: ([x, y]: number[]) => [24 - x!, 24 - y!],
  clockwise: ([x, y]: number[]) => [24 - y!, x!],
  anticlockwise: ([x, y]: number[]) => [y!, 24 - x!],
};

test.each([
  ["chevron-up", "chevron-down", turns.half],
  ["chevron-left", "chevron-down", turns.clockwise],
  ["chevron-right", "chevron-down", turns.anticlockwise],
  ["arrow-left", "arrow-right", turns.half],
  ["arrow-down", "arrow-right", turns.clockwise],
  ["arrow-up", "arrow-right", turns.anticlockwise],
  ["chevrons-right", "chevrons-left", turns.half],
  ["chevrons-up", "chevrons-left", turns.clockwise],
  ["swap-vertical", "swap", turns.clockwise],
] as const)("%s is %s turned about the centre", (name, base, turn) => {
  const points = (glyph: string) =>
    [...sources.find((source) => source.name === glyph)!.doc.querySelectorAll("path")].map((path) => {
      const flat = path.getAttribute("d")!.slice(1).split(" ").map(Number);
      return flat.flatMap((_, i) => (i % 2 ? [] : [flat.slice(i, i + 2)]));
    });
  const rounded = (paths: number[][][]) => paths.map((path) => path.map((point) => point.map((v) => Math.round(v * 100) / 100)));
  expect(points(name)).toEqual(rounded(points(base).map((path) => path.map(turn))));
});

const shapes = (glyph: string) => [...sources.find(({ name }) => name === glyph)!.doc.documentElement.children];
const markup = (glyph: string) => shapes(glyph).map((shape) => shape.outerHTML);

test.each([
  ["eye-struck", "eye"],
  ["pin-struck", "pin"],
  ["bell-struck", "bell"],
  ["bolt-struck", "bolt"],
  ["bulb-struck", "bulb"],
  ["power-struck", "power"],
  ["wireless-struck", "wireless"],
])("%s is %s with a strike over it, so swapping them moves nothing", (struck, glyph) => {
  expect(markup(struck).slice(0, -1)).toEqual(markup(glyph));
});

test.each([
  ["shield-bang", "shield", 0],
  ["shield-check", "shield", 0],
  ["copy-plus", "copy", 0],
  ["copy-plus", "copy", 1],
  ["upload", "download", 1],
  ["cloud-download", "cloud-upload", 0],
  ["arrow-up-circle", "arrow-down-circle", 0],
  ["dot-circle", "circle", 0],
  ["play-circle", "circle", 0],
  ["stop-circle", "circle", 0],
  ["question-circle", "circle", 0],
  ["check-square", "check-circle", 1],
  ["slash-square", "check-square", 0],
  ["list", "list-numbered", 0],
  ["list-plus", "list-check", 0],
  ["list-x", "list-check", 0],
  ["window", "terminal", 0],
  ["layout", "terminal", 0],
  ["sidebar", "terminal", 0],
  ["sidebar-close", "sidebar", 0],
  ["sidebar-close", "sidebar", 1],
  ["line-chart", "bar-chart", 0],
  ["unfold", "fold", 1],
  ["page-code", "page", 0],
  ["page-code", "page", 1],
  ["page-diff", "page", 0],
  ["page-diff", "page", 1],
  ["page-down", "page", 0],
  ["page-down", "page", 1],
  ["page-plus", "page", 0],
  ["page-plus", "page", 1],
  ["page-up", "page", 0],
  ["page-up", "page", 1],
  ["page-x", "page", 0],
  ["page-x", "page", 1],
  ["clipboard-copy", "clipboard-paste", 0],
  ["clipboard-copy", "clipboard-list", 1],
  ["clipboard-paste", "clipboard-list", 1],
  ["drive-download", "drive", 0],
  ["drive-download", "drive", 1],
  ["drive-upload", "drive", 0],
  ["drive-upload", "drive", 1],
  ["database-bolt", "database", 0],
  ["bust-plus", "bust-minus", 0],
  ["bust-plus", "bust-minus", 1],
  ["battery-bang", "battery", 0],
  ["battery-bang", "battery", 1],
  ["battery-charging", "battery", 0],
  ["battery-charging", "battery", 1],
  ["battery-full", "battery", 0],
  ["battery-full", "battery", 1],
  ["battery-low", "battery", 0],
  ["battery-low", "battery", 1],
  ["speaker-x", "speaker", 0],
  ["door-open", "door-closed", 0],
  ["thermometer-cold", "thermometer", 0],
  ["thermometer-hot", "thermometer", 0],
] as const)("%s keeps %s's shape %i, so the pair line up", (glyph, base, shape) => {
  expect(markup(glyph)).toContain(markup(base)[shape]);
});

test.each([
  ["redo", "undo"],
  ["rewind", "fast-forward"],
  ["skip-back", "skip-forward"],
])("%s is %s mirrored", (name, base) => {
  const outlines = (glyph: string) => shapes(glyph).map((shape) => shape.getAttribute("d")!);
  const mirror = (d: string) =>
    d.replace(/(A[\d.]+ [\d.]+ 0 [01]) ([01])|([\d.]+)( [\d.]+)/g, (_, arc, sweep, x, y) =>
      arc ? `${arc} ${1 - sweep}` : `${Math.round((24 - x) * 100) / 100}${y}`,
    );
  expect(outlines(name)).toEqual(outlines(base).map(mirror));
});

test("toggle-off and toggle-on share the pill, so switching them moves only the knob", () => {
  expect(markup("toggle-on")[0]).toBe(markup("toggle-off")[0]);
});

test.each(["play", "stop", "pause", "fast-forward", "rewind", "skip-back", "skip-forward", "star", "bookmark", "glasses"])("%s is closed outlines alone, so it fills as well as it strokes", (glyph) => {
  for (const shape of shapes(glyph)) {
    if (shape.tagName === "path") expect(shape.getAttribute("d")).toMatch(/^M[^Mz]*z$/);
    else expect(shape.tagName).toBe("rect");
  }
});

test("spinner's arcs lie on one circle about the centre, so it spins without wobbling", () => {
  const d = shapes("spinner")[0]!.getAttribute("d")!;
  const arcs = [...d.matchAll(/M([\d.]+) ([\d.]+)A([\d.]+) \3 0 0 1 ([\d.]+) ([\d.]+)/g)].map((match) => match.slice(1).map(Number));
  expect(arcs).toHaveLength(2);
  for (const [x0, y0, r, x1, y1] of arcs) {
    for (const [x, y] of [[x0, y0], [x1, y1]]) expect(Math.hypot(x! - 12, y! - 12)).toBeCloseTo(r!, 10);
  }
  expect(arcs[1]).toEqual(arcs[0]!.map((v, i) => (i === 2 ? v : Math.round((24 - v) * 100) / 100)));
});

test("the built sprite holds exactly one symbol per glyph, each drawn as its source with the stroke on the symbol", () => {
  const sprite = new DOMParser().parseFromString(readFileSync(join(root, "dist/sprite.svg"), "utf8"), "image/svg+xml");
  const symbols = [...sprite.documentElement.children];
  expect(symbols.map((symbol) => symbol.tagName)).toEqual(ICON_NAMES.map(() => "symbol"));
  expect(symbols.map((symbol) => symbol.id)).toEqual(ICON_NAMES.map((name) => `icon-${name}`));
  for (const { name, doc } of sources) {
    const symbol = sprite.getElementById(`icon-${name}`)!;
    for (const attribute of ["viewBox", "fill", "stroke", "style", "stroke-linecap", "stroke-linejoin"]) {
      expect(symbol.getAttribute(attribute)).toBe(doc.documentElement.getAttribute(attribute));
    }
    expect(symbol.innerHTML.replace(/\s+/g, "")).toBe(doc.documentElement.innerHTML.replace(/\s+/g, "").replaceAll(' xmlns="http://www.w3.org/2000/svg"', ""));
  }
  expect(readdirSync(join(root, "dist/glyphs")).sort()).toEqual(ICON_NAMES.map((name) => `${name}.svg`));
});
