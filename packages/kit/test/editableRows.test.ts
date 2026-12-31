import { createRoot, createSignal } from "solid-js";
import { expect, test } from "vitest";

import { canonicalText, createRowList } from "../src/index";
import type { RowListOptions } from "../src/index";

interface Pin {
  name: string;
  pin?: number | null;
}

const setup = (seed: Pin[], options?: RowListOptions<Pin>) =>
  createRoot(() => {
    const [saved, setSaved] = createSignal(seed);
    return { answer: setSaved, ...createRowList(saved, options) };
  });

const hall = { name: "Hall", pin: 1 };
const yard = { name: "Yard", pin: 2 };

test("rows are patched, added and removed by position, and a reset takes the server's", () => {
  const list = setup([hall, yard]);
  list.patch(1, { pin: 3 });
  list.add({ name: "Gate" });
  list.remove(0);
  expect(list.rows()).toEqual([{ name: "Yard", pin: 3 }, { name: "Gate" }]);
  list.reset();
  expect(list.rows()).toEqual([hall, yard]);
});

test("changes is every row once one has changed, and undefined until then", () => {
  const list = setup([hall, yard]);
  expect([list.dirty(), list.changes()]).toEqual([false, undefined]);
  list.patch(0, { pin: 4 });
  expect([list.dirty(), list.changes()]).toEqual([true, [{ name: "Hall", pin: 4 }, yard]]);
  list.patch(0, { pin: 1 });
  expect([list.dirty(), list.changes()]).toEqual([false, undefined]);
});

test("the order of the rows, and of a row's keys, is not a difference", () => {
  const list = setup([hall, yard]);
  list.answer([{ pin: 2, name: "Yard" }, hall]);
  expect(list.rows()[0]).toBe(hall);
  list.remove(0);
  list.add(hall);
  expect(list.dirty()).toBe(false);
});

test("a row there twice is not the same as there once", () => {
  const list = setup([hall, yard]);
  list.add({ ...hall });
  expect(list.dirty()).toBe(true);
  list.answer([hall, hall, yard]);
  expect(list.dirty()).toBe(false);
  list.remove(0);
  list.add(yard);
  expect(list.dirty(), "as many rows, another one doubled").toBe(true);
});

test("an edited list keeps its rows when the server's move", () => {
  const list = setup([hall]);
  list.add(yard);
  list.answer([{ name: "Gate", pin: 9 }]);
  expect(list.rows()).toEqual([hall, yard]);
});

test("null and left out differ, unless comparable drops the nulls", () => {
  const withoutNulls = (row: Pin) => Object.fromEntries(Object.entries(row).filter(([, value]) => value !== null));
  for (const [options, dirty] of [[{}, true], [{ comparable: withoutNulls }, false]] as const) {
    const list = setup([{ name: "Hall" }], options);
    list.patch(0, { pin: null });
    expect(list.dirty()).toBe(dirty);
  }
});

test("comparable may give text, to ignore capitals", () => {
  const list = setup([hall], { comparable: (row) => canonicalText(row).toLowerCase() });
  list.patch(0, { name: "HALL" });
  expect(list.dirty()).toBe(false);
});

test("normalise puts a row right as it is patched or added", () => {
  const list = setup([hall], { normalise: (row) => (row.name === "Spare" ? { name: row.name } : row) });
  list.patch(0, { name: "Spare" });
  list.add({ name: "Spare", pin: 5 });
  expect(list.rows()).toEqual([{ name: "Spare" }, { name: "Spare" }]);
});
