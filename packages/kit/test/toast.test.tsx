import { Show, createSignal } from "solid-js";
import { expect, test, vi } from "vitest";

import { Dialog, Toasts, toast } from "../src/index";
import { button, mount } from "../src/testing";
import { read, rule } from "./css";

const region = () => document.querySelector<HTMLElement>(".app-toasts")!;
const panel = () => region().querySelector<HTMLElement>("[popover]")!;
const sentences = () => [...document.querySelectorAll(".app-toast__sentence")].map((s) => s.textContent);
const dismiss = (sentence: string) =>
  [...document.querySelectorAll(".app-toast")]
    .find((t) => t.textContent === sentence)!
    .querySelector<HTMLButtonElement>("button[aria-label=Dismiss]")!;
const opened = () => new Promise<void>((done) => queueMicrotask(done));

test("good and neutral toasts leave after 5 s, and warn and bad stay until dismissed", () => {
  vi.useFakeTimers();
  mount(() => <Toasts />);
  toast.good("Saved");
  toast.neutral("Nothing changed");
  toast.warn("Saved, but not yet applied");
  toast.bad("Couldn't save");
  vi.advanceTimersByTime(4_999);
  expect(sentences()).toEqual(["Saved", "Nothing changed", "Saved, but not yet applied", "Couldn't save"]);
  vi.advanceTimersByTime(1);
  expect(sentences()).toEqual(["Saved, but not yet applied", "Couldn't save"]);
  vi.advanceTimersByTime(60_000);
  expect(sentences()).toEqual(["Saved, but not yet applied", "Couldn't save"]);
});

test("every toast has a labelled Dismiss button that removes it, and the panel hides with the last one", () => {
  mount(() => <Toasts />);
  toast.bad("Couldn't save");
  toast.good("Saved");
  expect(panel().style.display, "shown").toBe("block");
  const button = dismiss("Saved");
  expect(button.type).toBe("button");
  expect(button.title).toBe("Dismiss");
  button.click();
  expect(sentences()).toEqual(["Couldn't save"]);
  dismiss("Couldn't save").click();
  expect(sentences()).toEqual([]);
  expect(panel().style.display, "hidden").toBe("");
});

test("each tone draws its own mark beside the sentence, hidden from a screen reader", () => {
  mount(() => <Toasts />);
  for (const tone of ["good", "warn", "bad", "neutral"] as const) toast[tone](tone);
  const marks = [...document.querySelectorAll(".app-toast > .app-status-mark")];
  expect(marks.map((m) => m.getAttribute("aria-hidden"))).toEqual(["true", "true", "true", "true"]);
  expect(new Set(marks.map((m) => m.innerHTML)).size).toBe(4);
  expect([...document.querySelectorAll(".app-toast")].map((t) => t.className)).toEqual(
    ["good", "warn", "bad", "neutral"].map((tone) => `app-toast app-toast--${tone}`),
  );
});

test("the region is one polite status for every tone, never an alert, and stays rendered around the popover it shows", () => {
  mount(() => <Toasts />);
  expect(region().getAttribute("role")).toBe("status");
  expect(region().getAttribute("aria-atomic"), "an arrival reads only itself").toBe("false");
  expect(region().parentElement).toBe(document.body);
  expect(panel().getAttribute("popover")).toBe("manual");
  toast.bad("Couldn't save");
  expect(document.querySelector("[role=alert]")).toBeNull();
  expect(region().hasAttribute("popover"), "the panel hides, not the live region").toBe(false);
});

test("a toast outlives the component that raised it", () => {
  const [screen, setScreen] = createSignal(true);
  const Screen = () => <button onClick={() => toast.bad("Couldn't save")}>Save</button>;
  mount(() => (
    <>
      <Toasts />
      <Show when={screen()}>
        <Screen />
      </Show>
    </>
  ));
  button("Save").click();
  setScreen(false);
  expect(sentences()).toEqual(["Couldn't save"]);
});

test("clear takes down every tone and hides the panel, and a cleared toast's 5 s never takes down a later one", () => {
  vi.useFakeTimers();
  mount(() => <Toasts />);
  for (const tone of ["good", "warn", "bad", "neutral"] as const) toast[tone](tone);
  vi.advanceTimersByTime(3_000);
  toast.clear();
  expect(sentences()).toEqual([]);
  expect(panel().style.display, "hidden").toBe("");

  toast.good("Saved");
  expect(panel().style.display, "shown again").toBe("block");
  vi.advanceTimersByTime(4_999);
  expect(sentences()).toEqual(["Saved"]);
  vi.advanceTimersByTime(1);
  expect(sentences()).toEqual([]);
});

test("a kept toast outlasts one clear and falls to the next, whatever its tone", () => {
  mount(() => <Toasts />);
  for (const tone of ["good", "warn", "bad", "neutral"] as const) {
    toast[tone](`${tone} kept`, { keep: true });
    toast[tone](`${tone} not kept`);
  }
  toast.clear();
  expect(sentences()).toEqual(["good kept", "warn kept", "bad kept", "neutral kept"]);
  expect(panel().style.display, "still shown").toBe("block");
  toast.clear();
  expect(sentences()).toEqual([]);
  expect(panel().style.display, "hidden").toBe("");
});

test("a keep of false or undefined is the same as none", () => {
  mount(() => <Toasts />);
  toast.bad("One", { keep: false });
  toast.bad("Two", { keep: undefined });
  toast.bad("Three", undefined);
  toast.clear();
  expect(sentences()).toEqual([]);
});

test("a kept toast's element is the same one after a clear, so it is not announced again", () => {
  mount(() => <Toasts />);
  toast.bad("Couldn't save");
  toast.good("Host added", { keep: true });
  const kept = dismiss("Host added").parentElement;
  toast.clear();
  expect(sentences()).toEqual(["Host added"]);
  expect(document.querySelector(".app-toast")).toBe(kept);
});

test("a kept good toast still leaves 5 s after it was raised, clear or no clear", () => {
  vi.useFakeTimers();
  mount(() => <Toasts />);
  toast.good("Host added", { keep: true });
  vi.advanceTimersByTime(3_000);
  toast.clear();
  vi.advanceTimersByTime(1_999);
  expect(sentences()).toEqual(["Host added"]);
  vi.advanceTimersByTime(1);
  expect(sentences()).toEqual([]);
});

test("clear with no Toasts mounted does nothing", () => {
  expect(() => toast.clear()).not.toThrow();
});

test("a toast raised with no Toasts mounted is dropped, and unmounting Toasts drops what it showed", () => {
  toast.bad("Nobody sees this");
  const [mounted, setMounted] = createSignal(true);
  mount(() => (
    <Show when={mounted()}>
      <Toasts />
    </Show>
  ));
  expect(sentences()).toEqual([]);
  toast.warn("Still pending");
  toast.warn("Kept over a navigation", { keep: true });
  setMounted(false);
  expect(document.querySelector(".app-toasts"), "taken out of the body").toBeNull();
  setMounted(true);
  expect(sentences()).toEqual([]);
});

test("each arrival hides then shows the panel, so it is topmost in the top layer", () => {
  mount(() => <Toasts />);
  const states: string[] = [];
  panel().addEventListener("toggle", (e) => states.push((e as ToggleEvent).newState));
  toast.bad("One");
  toast.bad("Two");
  expect(states).toEqual(["open", "closed", "open"]);
});

test("the region moves into an open modal dialog, the topmost of several, and back when each closes", async () => {
  const [outer, setOuter] = createSignal(false);
  const [inner, setInner] = createSignal(false);
  mount(() => (
    <>
      <Toasts />
      {/* The inner one comes first in the document, so only the order they opened in says which is on top. */}
      <Show when={inner()}>
        <Dialog title="Inner" onClose={() => setInner(false)}>
          <p>Inner</p>
        </Dialog>
      </Show>
      <Show when={outer()}>
        <Dialog title="Outer" onClose={() => setOuter(false)}>
          <p>Outer</p>
        </Dialog>
      </Show>
    </>
  ));
  const dialog = (title: string) => [...document.querySelectorAll("dialog")].find((d) => d.textContent?.startsWith(title))!;

  toast.bad("Shown before");
  setOuter(true);
  await opened();
  expect(region().parentElement).toBe(dialog("Outer"));
  expect(panel().style.display, "shown again over the dialog").toBe("block");

  setInner(true);
  await opened();
  expect(region().parentElement).toBe(dialog("Inner"));

  setInner(false);
  await opened();
  expect(region().parentElement).toBe(dialog("Outer"));

  setOuter(false);
  await opened();
  expect(region().parentElement).toBe(document.body);
  expect(sentences()).toEqual(["Shown before"]);
});

test("a toast raised in the tick its dialog closes ends up outside it, shown", async () => {
  const [open, setOpen] = createSignal(true);
  mount(() => (
    <>
      <Toasts />
      <Show when={open()}>
        <Dialog title="Rename" onClose={() => setOpen(false)}>
          <p>Name</p>
        </Dialog>
      </Show>
    </>
  ));
  await opened();
  expect(region().parentElement?.tagName).toBe("DIALOG");
  toast.good("Renamed");
  setOpen(false);
  await opened();
  expect(region().parentElement).toBe(document.body);
  expect(sentences()).toEqual(["Renamed"]);
  expect(panel().style.display).toBe("block");
});

test("toasts sit fixed in the end corner, toned as notices are, with no motion", () => {
  const css = read("kit.css");
  expect(rule(css, ".app-toasts")).toMatch(/position: fixed;/);
  expect(rule(css, ".app-toasts__panel")).toMatch(/inset: auto var\(--app-space-lg\) var\(--app-space-lg\) auto;/);
  for (const tone of ["good", "warn", "bad"])
    expect(rule(css, `.app-toast--${tone}`)).toMatch(`background: var(--app-${tone}-bg);\n  border-color: var(--app-${tone});`);
  expect(css).not.toMatch(/\.app-toast[^{]*\{[^}]*(transition|animation)/);
});
