import { expect, test } from "vitest";
import { createStore, reconcile } from "solid-js/store";

import { BatteryGauge } from "../src/index";
import type { BatteryGaugeProps } from "../src/index";
import { mount } from "../src/testing";
import { forcedColours, read, rule } from "./css";

type Reading = Omit<BatteryGaugeProps, "label">;

const gauge = (reading: Reading) => mount(() => <BatteryGauge label="House battery" {...reading} />).querySelector("svg")!;
const name = (svg: SVGElement) => svg.getAttribute("aria-label");
const fill = (svg: SVGElement) => svg.querySelector<SVGRectElement>(".app-battery-gauge__fill");
const mark = (svg: SVGElement) => svg.querySelector(".app-battery-gauge__mark");
const dashed = (svg: SVGElement) => svg.classList.contains("app-battery-gauge--unknown");
const span = (rect: Element | null) => rect && [Number(rect.getAttribute("y")), Number(rect.getAttribute("height"))];

test("a BatteryGauge is one image named by its battery, its whole percent and its flow", () => {
  expect(gauge({ level: 62 }).getAttribute("role")).toBe("img");
  expect(name(gauge({ level: 62 }))).toBe("House battery: 62%");
  expect(name(gauge({ level: 61.6, flow: "charging" }))).toBe("House battery: 62%, charging");
  expect(name(gauge({ level: 8, flow: "discharging" }))).toBe("House battery: 8%, discharging");
});

test("a BatteryGauge fills from the floor up, and holds its level to 0 to 100", () => {
  expect(span(fill(gauge({ level: 50 })))).toEqual([33, 24]);
  expect(span(fill(gauge({ level: 100 })))).toEqual([9, 48]);
  expect(span(fill(gauge({ level: 140 })))).toEqual([9, 48]);
  expect(name(gauge({ level: 140 }))).toBe("House battery: 100%");
  expect(name(gauge({ level: -5 }))).toBe("House battery: 0%");
  expect(fill(gauge({ level: -5 }))).toBeNull();
});

test("a sliver of a BatteryGauge's fill is rounded by half its height, so its ends are not drawn out to points", () => {
  expect(fill(gauge({ level: 5 }))!.getAttribute("rx")).toBe("1.2");
  expect(fill(gauge({ level: 50 }))!.getAttribute("rx")).toBe("3");
});

test("a BatteryGauge whose level is absent or not finite is unknown: dashed and never filled, with its flow still marked", () => {
  for (const level of [undefined, null as unknown as undefined, NaN, Infinity, -Infinity]) {
    const svg = gauge({ level, flow: "charging" });
    expect(name(svg)).toBe("House battery: unknown, charging");
    expect(dashed(svg)).toBe(true);
    expect(fill(svg)).toBeNull();
    expect(mark(svg)).not.toBeNull();
  }
});

test("a BatteryGauge at 0 is known: a solid outline, empty, and named 0%", () => {
  const svg = gauge({ level: 0 });
  expect(name(svg)).toBe("House battery: 0%");
  expect(dashed(svg)).toBe(false);
  expect(fill(svg)).toBeNull();
});

test("a BatteryGauge marks charging and discharging differently, and idle not at all", () => {
  const [charging, discharging] = (["charging", "discharging"] as const).map((flow) => mark(gauge({ level: 50, flow }))!);
  expect(charging!.getAttribute("d")).not.toBe(discharging!.getAttribute("d"));
  expect(charging!.namespaceURI).toBe("http://www.w3.org/2000/svg");
  expect(mark(gauge({ level: 50 }))).toBeNull();
});

test("a BatteryGauge follows its props in place, on the one svg", () => {
  const [reading, setReading] = createStore<Reading>({});
  const show = (next: Reading) => setReading(reconcile(next));
  const svg = gauge(reading);
  show({ level: 25, flow: "discharging", colour: "var(--app-good)", class: "wide" });
  expect(svg.isConnected).toBe(true);
  expect(name(svg)).toBe("House battery: 25%, discharging");
  expect(svg.getAttribute("class")).toBe("app-battery-gauge wide");
  const filled = fill(svg)!;
  const marked = mark(svg)!;
  const arrow = marked.getAttribute("d");
  expect(filled.style.getPropertyValue("--battery-gauge-fill")).toBe("var(--app-good)");

  show({ level: 75, flow: "charging" });
  expect(name(svg)).toBe("House battery: 75%, charging");
  expect(fill(svg)).toBe(filled);
  expect(span(filled)).toEqual([21, 36]);
  expect(filled.style.getPropertyValue("--battery-gauge-fill")).toBe("");
  expect(mark(svg)).toBe(marked);
  expect(marked.getAttribute("d")).not.toBe(arrow);

  show({});
  expect(name(svg)).toBe("House battery: unknown");
  expect(dashed(svg)).toBe(true);
  expect(fill(svg)).toBeNull();
  expect(mark(svg)).toBeNull();
});

test("a BatteryGauge holds no id or reference, so many can share a page", () => {
  expect(gauge({ level: 50, flow: "charging" }).outerHTML).not.toMatch(/\sid=|url\(/);
});

test("an unknown BatteryGauge's dashes divide its outline evenly", () => {
  const outline = gauge({}).querySelector(".app-battery-gauge__outline")!;
  const [, dash, gap] = /stroke-dasharray: (\d+) (\d+);/.exec(
    rule(read("kit.css"), ".app-battery-gauge--unknown .app-battery-gauge__outline"),
  )!;
  expect(Number(outline.getAttribute("pathLength")) % (Number(dash) + Number(gap))).toBe(0);
});

test("a BatteryGauge is drawn in the text's colour and the kit's tokens, and in system colours when they are forced", () => {
  const css = read("kit.css");
  expect(rule(css, ".app-battery-gauge")).toMatch(/width: 1\.5rem;/);
  expect(rule(css, ".app-battery-gauge__outline")).toMatch(/stroke: currentcolor;/);
  expect(rule(css, ".app-battery-gauge__cap")).toMatch(/fill: var\(--app-text-muted\);/);
  expect(rule(css, ".app-battery-gauge__fill")).toMatch(/fill: var\(--battery-gauge-fill, var\(--app-accent\)\);/);
  expect(rule(css, ".app-battery-gauge__mark")).toMatch(
    /fill: var\(--app-gauge-mark\);\s*stroke: var\(--app-gauge-mark-edge\);[^}]*paint-order: stroke;/,
  );
  const forced = forcedColours(css);
  expect(rule(forced, ".app-battery-gauge__cap,\n.app-battery-gauge__fill")).toMatch(/fill: CanvasText;/);
  expect(rule(forced, ".app-battery-gauge__mark")).toMatch(/fill: Canvas;\s*stroke: CanvasText;/);
});
