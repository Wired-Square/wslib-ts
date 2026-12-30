import { expect, test } from "vitest";

import { StackedCell } from "../src/index";
import { mount } from "../src/testing";
import { read, rule } from "./css";

const lines = (root: HTMLElement) =>
  [...root.querySelectorAll<HTMLElement>(".app-stacked-cell > .app-text")].map(({ textContent, dataset }) => [textContent, dataset.tone]);

test("a StackedCell stacks over above under, gives both in its tooltip, and leads with the lower", () => {
  const root = mount(() => <StackedCell over="Hall panel" under="Pad 2" />);
  expect(root.querySelector<HTMLElement>(".app-stacked-cell")!.title).toBe("Hall panel · Pad 2");
  expect(lines(root)).toEqual([["Hall panel", "subtle"], ["Pad 2", undefined]]);
});

test("a StackedCell led by its upper line draws it in the default ink whatever the cell's colour", () => {
  const root = mount(() => <StackedCell lead="over" over="Goodnight" under="At 19:00" />);
  expect(lines(root)).toEqual([["Goodnight", undefined], ["At 19:00", "subtle"]]);
  expect(root.querySelector(".app-text")!.matches('.app-stacked-cell[data-lead="over"] > :first-child')).toBe(true);
  expect(rule(read("kit.css"), '.app-stacked-cell[data-lead="over"] > :first-child')).toContain("color: var(--app-text);");
});
