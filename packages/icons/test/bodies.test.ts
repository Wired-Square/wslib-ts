import { readFileSync } from "node:fs";
import { join } from "node:path";

import { expect, test } from "vitest";

import * as named from "../src/bodies";
import { VIEW_BOX, bodies } from "../src/bodies";
import { ICON_NAMES } from "../src/index";

const parse = (svg: string) => new DOMParser().parseFromString(svg, "image/svg+xml").documentElement;
const source = (name: string) => parse(readFileSync(join(import.meta.dirname, "../glyphs", `${name}.svg`), "utf8"));
const camel = (name: string) => name.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());

test("bodies holds one body per glyph, each the named export of the same camelCase name that ./solid uses", () => {
  expect(Object.keys(bodies).sort()).toEqual([...ICON_NAMES].sort());
  for (const name of ICON_NAMES) expect(named[camel(name) as keyof typeof named]).toBe(bodies[name]);
  expect(Object.keys(named).sort()).toEqual([...ICON_NAMES.map(camel), "VIEW_BOX", "bodies"].sort());
});

test("VIEW_BOX is every glyph's view box", () => {
  for (const name of ICON_NAMES) expect(source(name).getAttribute("viewBox")).toBe(VIEW_BOX);
});

test.each(ICON_NAMES)("%s's body is its source's shapes, colour parts kept, with nothing that pins the stroke width", (name) => {
  const body = parse(`<svg xmlns="http://www.w3.org/2000/svg">${bodies[name]}</svg>`);
  expect(body.innerHTML).toBe(source(name).innerHTML.replace(/\s*\n\s*/g, ""));
  expect(bodies[name]).not.toMatch(/stroke-width|--icon-stroke/);
});
