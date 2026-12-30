import { Show, createSignal } from "solid-js";
import { afterEach, beforeEach, expect, test, vi } from "vitest";

import { useNow } from "../src/index";
import { mount } from "../src/testing";

let hidden = false;
const show = (visible: boolean) => {
  hidden = !visible;
  document.dispatchEvent(new Event("visibilitychange"));
};

beforeEach(() => {
  hidden = false;
  vi.spyOn(document, "hidden", "get").mockImplementation(() => hidden);
  vi.useFakeTimers({ now: 0 });
});
afterEach(() => vi.useRealTimers());

const Clock = (props: { every: number }) => <output>{useNow(props.every)()}</output>;
const readings = (root: HTMLElement) => [...root.querySelectorAll("output")].map((out) => out.textContent);

test("callers with one interval share a clock, and another interval has its own", () => {
  const root = mount(() => [<Clock every={1_000} />, <Clock every={1_000} />, <Clock every={400} />]);
  expect(vi.getTimerCount()).toBe(2);
  vi.advanceTimersByTime(1_000);
  expect(readings(root)).toEqual(["1000", "1000", "800"]);
});

test("a caller joining a running clock brings it up to date without delaying its next tick", () => {
  const [joined, setJoined] = createSignal(false);
  const root = mount(() => [<Clock every={1_000} />, <Show when={joined()}><Clock every={1_000} /></Show>]);
  vi.advanceTimersByTime(700);
  setJoined(true);
  expect(readings(root)).toEqual(["700", "700"]);
  vi.advanceTimersByTime(300);
  expect(readings(root)).toEqual(["1000", "1000"]);
});

test("the clock stops with its last caller, and starts afresh for the next", () => {
  const unlistened = vi.spyOn(document, "removeEventListener");
  const [first, setFirst] = createSignal(true);
  const [second, setSecond] = createSignal(true);
  const root = mount(() => [
    <Show when={first()}><Clock every={1_000} /></Show>,
    <Show when={second()}><Clock every={1_000} /></Show>,
  ]);
  setFirst(false);
  expect(vi.getTimerCount()).toBe(1);
  setSecond(false);
  expect(vi.getTimerCount()).toBe(0);
  expect(unlistened).toHaveBeenCalledWith("visibilitychange", expect.any(Function));

  vi.advanceTimersByTime(5_500);
  setSecond(true);
  expect(readings(root)).toEqual(["5500"]);
});

test("the clock stops while the page is hidden, and reads the time at once when it is shown", () => {
  const root = mount(() => <Clock every={1_000} />);
  show(false);
  expect(vi.getTimerCount()).toBe(0);
  vi.advanceTimersByTime(60_500);
  expect(readings(root)).toEqual(["0"]);
  show(true);
  expect(readings(root)).toEqual(["60500"]);
  vi.advanceTimersByTime(1_000);
  expect(readings(root)).toEqual(["61500"]);
});

test("a caller mounted while the page is hidden reads the time and does not tick until it is shown", () => {
  show(false);
  vi.advanceTimersByTime(3_000);
  const root = mount(() => <Clock every={1_000} />);
  expect(readings(root)).toEqual(["3000"]);
  expect(vi.getTimerCount()).toBe(0);
  show(true);
  expect(vi.getTimerCount()).toBe(1);
});
