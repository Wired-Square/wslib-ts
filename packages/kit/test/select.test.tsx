import { For, createSignal } from "solid-js";
import { createStore } from "solid-js/store";
import { expect, test, vi } from "vitest";

import { Select } from "../src/index";
import type { SelectOption, SelectProps } from "../src/index";
import { field, mount } from "../src/testing";

const roles = (...values: string[]): SelectOption[] => values.map((value) => ({ value, label: value.toUpperCase() }));

const role = () => field("Role") as unknown as HTMLSelectElement;

const words = () => [...role().options].map((option) => option.text);

const chosen = () => role().selectedOptions[0]?.text;

const choose = (value: string) => {
  role().value = value;
  role().dispatchEvent(new Event("change", { bubbles: true }));
};

test("Select draws options instead of its children, each by its label, a disabled one disabled", () => {
  mount(() => (
    <Select label="Role" options={[{ value: "op", label: "Operator" }, { value: "admin", label: "Admin", disabled: true }]}>
      <option>child</option>
    </Select>
  ));
  expect([...role().options].map((option) => [option.value, option.text, option.disabled])).toEqual([
    ["op", "Operator", false],
    ["admin", "Admin", true],
  ]);
});

test("a Select's choice follows value when its options arrive after it, are replaced or change order", () => {
  const [options, setOptions] = createSignal<SelectOption[]>();
  mount(() => <Select label="Role" value="b" options={options()} />);
  for (const next of [[], roles("a", "b", "c"), roles("a", "b", "c"), roles("c", "a", "b"), roles("b", "a"), roles("x", "y", "z", "b")]) {
    setOptions(next);
    expect(words()).toEqual(next.map(({ label }) => label));
    expect(chosen()).toBe(next.length ? "B" : undefined);
  }
});

test("a Select's choice follows value when both change at once, and when options in a store change in place", () => {
  const [state, setState] = createStore({ value: "a", options: roles("a", "b") });
  mount(() => <Select label="Role" value={state.value} options={state.options} />);
  setState({ value: "c", options: roles("b", "c") });
  expect(chosen()).toBe("C");
  setState("options", 0, { value: "c", label: "First" });
  setState("options", 1, { value: "d", label: "Last" });
  expect(chosen()).toBe("First");
  setState("value", "d");
  expect(chosen()).toBe("Last");
});

test("a Select whose value matches none of its options is blank, and takes the choice when one arrives", () => {
  const [options, setOptions] = createSignal(roles("a", "b"));
  mount(() => <Select label="Role" value="gone" options={options()} />);
  expect(chosen()).toBeUndefined();
  setOptions(roles("b", "a", "c"));
  expect(chosen()).toBeUndefined();
  setOptions(roles("a", "gone"));
  expect(chosen()).toBe("GONE");
});

test("a Select with no value keeps the person's choice while it is offered, and is the first enabled option once it is not", () => {
  const [options, setOptions] = createSignal<SelectOption[]>([]);
  mount(() => <Select label="Role" options={options()} />);
  setOptions(roles("a", "b", "c"));
  expect(chosen()).toBe("A");
  choose("b");
  for (const next of [roles("a", "b", "c"), roles("c", "a", "b")]) {
    setOptions(next);
    expect(chosen()).toBe("B");
  }
  setOptions(roles("c", "a", "d"));
  expect(chosen(), "not the one now in its place").toBe("C");
  setOptions([{ value: "x", label: "X", disabled: true }, ...roles("y", "z")]);
  expect(chosen()).toBe("Y");
});

test("equal options leave a Select's option elements in place, so an open list stays open", () => {
  const [options, setOptions] = createSignal(roles("a", "b"));
  mount(() => <Select label="Role" value="a" options={options()} />);
  const before = [...role().options];
  setOptions(roles("a", "b"));
  expect([...role().options].every((option, at) => option === before[at])).toBe(true);
});

test("a Select with options hands its caller the element by ref, its options and choice in it", () => {
  const ref = vi.fn((select: HTMLSelectElement) => select.options.length);
  let kept!: HTMLSelectElement;
  mount(() => (
    <>
      <Select label="Role" ref={ref} value="b" options={roles("a", "b")} />
      <Select label="Other" ref={kept} options={roles("a")} />
    </>
  ));
  expect(ref.mock.calls.map(([select]) => select)).toEqual([role()]);
  expect(ref).toHaveReturnedWith(2);
  expect(kept).toBe(field("Other"));
});

test("a Select given children takes its first choice from value, and leaves a later change of them to the browser", () => {
  const [names, setNames] = createSignal(["a", "b"]);
  mount(() => (
    <Select label="Role" value="b">
      <For each={names()}>{(name) => <option value={name}>{name}</option>}</For>
    </Select>
  ));
  expect(chosen()).toBe("b");
  setNames(["a", "c"]);
  expect(chosen()).toBe("a");
});

test("onValue takes the type of the options' values, and a string from children", () => {
  const [mode, setMode] = createSignal<"on" | "off">("on");
  const modes = [{ value: "on", label: "On" }, { value: "off", label: "Off" }] as const;
  mount(() => <Select label="Role" value={mode()} options={modes} onValue={(value) => setMode(value)} />);
  choose("off");
  expect(mode()).toBe("off");
});

// Never called: the typecheck is the test.
export const typed = (props: SelectProps, heard: (value: string) => void, narrow: (value: "on") => void) => [
  <Select {...props} />,
  <Select label="Mode" onValue={(value) => heard(value.trim())} />,
  // @ts-expect-error children give any string
  <Select label="Mode" onValue={narrow} />,
  // @ts-expect-error a handler too narrow for the options
  <Select label="Mode" options={[{ value: "on", label: "On" }, { value: "off", label: "Off" }]} onValue={narrow} />,
];
