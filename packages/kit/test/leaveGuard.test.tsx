import { createSignal } from "solid-js";
import { afterEach, expect, test, vi } from "vitest";

import { LeaveGuard } from "../src/index";
import type { LeaveEvent, LeaveGuardProps } from "../src/index";
import { button, mount, text } from "../src/testing";

afterEach(() => history.replaceState(null, "", "/"));

/** A router whose `go` tells the guard of a navigation and returns what became of it. */
function guarded(props: Partial<LeaveGuardProps> = {}) {
  let listener!: (event: LeaveEvent) => void;
  const [when, setWhen] = createSignal(true);
  mount(() => (
    <LeaveGuard when={when()} useBeforeLeave={(heard) => (listener = heard)} {...props}>
      The reply you started is not sent.
    </LeaveGuard>
  ));
  const go = (to: string | number, over: { options?: { replace?: boolean }; defaultPrevented?: boolean } = {}) => {
    const event = { from: { pathname: "/edit" }, to, defaultPrevented: false, preventDefault: vi.fn(), retry: vi.fn(), ...over };
    listener(event);
    return { held: event.preventDefault.mock.calls.length === 1, retry: event.retry };
  };
  return { go, setWhen };
}

const asked = () => document.querySelector("dialog") !== null;
const closingAsks = () => !window.dispatchEvent(new Event("beforeunload", { cancelable: true }));

test("a navigation while there is something to lose is held until it is discarded, which forces it through once", async () => {
  const { go } = guarded();
  const { held, retry } = go("/list");
  expect(held).toBe(true);
  expect(text()).toContain("Leave without saving?");
  expect(text()).toContain("The reply you started is not sent.");

  button("Discard and leave").click();
  await vi.waitFor(() => expect(asked()).toBe(false));
  expect(retry).toHaveBeenCalledExactlyOnceWith(true);
});

test("Cancel stays, and the next navigation is asked about again", () => {
  const { go } = guarded();
  const { retry } = go("/list");
  button("Cancel").click();
  expect(asked()).toBe(false);
  expect(retry).not.toHaveBeenCalled();
  expect(go("/list").held).toBe(true);
});

test("the app words the title and the verb", () => {
  const { go } = guarded({ title: "Discard your unsaved words?", verb: "Discard them" });
  go("/list");
  expect(text()).toContain("Discard your unsaved words?");
  expect(button("Discard them")).toBeTruthy();
});

test("nothing is asked with nothing to lose, on a replacement, on the same path, or once another listener has held it", () => {
  const { go, setWhen } = guarded();
  expect(go("/list", { options: { replace: true } }).held).toBe(false);
  expect(go("/edit?tab=2#end").held).toBe(false);
  expect(go("/list", { defaultPrevented: true }).held).toBe(false);
  setWhen(false);
  expect(go("/list").held).toBe(false);
  expect(asked()).toBe(false);
});

test("a path the words are kept at is not asked about, given without its query", () => {
  const keptAt = vi.fn((path: string) => path.startsWith("/edit/"));
  const { go } = guarded({ keptAt });
  expect(go("/edit/2?from=list").held).toBe(false);
  expect(keptAt).toHaveBeenCalledWith("/edit/2");
  expect(go("/list").held).toBe(true);
});

test("Back and Forward, a number of steps, are judged by the address the browser is already at", () => {
  const { go } = guarded({ keptAt: (path) => path === "/kept" });
  history.replaceState(null, "", "/list");
  expect(go(-1).held).toBe(true);
  history.replaceState(null, "", "/kept");
  expect(go(1).held).toBe(false);
  history.replaceState(null, "", "/edit?tab=1");
  expect(go(-1).held).toBe(false);
});

test("closing or reloading the tab asks only while there is something to lose", () => {
  const { setWhen } = guarded();
  expect(closingAsks()).toBe(true);
  setWhen(false);
  expect(closingAsks()).toBe(false);
});
