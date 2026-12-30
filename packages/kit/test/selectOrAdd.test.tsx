import { batch, createSignal } from "solid-js";
import { createStore } from "solid-js/store";
import { expect, test, vi } from "vitest";

import { Dialog, Form, SelectOrAdd } from "../src/index";
import type { SelectOrAddProps } from "../src/index";
import { button, field, mount, type } from "../src/testing";

const ADD = "Add a new one…";
const BACK = "Back to the list";
const NONE = "Not given";

const control = () => field("Team") as HTMLInputElement | HTMLSelectElement;
const select = () => control() as unknown as HTMLSelectElement;
const listing = () => control().tagName === "SELECT";
const drawn = () => [...select().options].map((o) => o.textContent);
const chosen = () => select().selectedOptions[0]?.textContent;

function choose(words: string) {
  const at = drawn().lastIndexOf(words);
  if (at < 0) throw new Error(`no choice reading "${words}"`);
  select().selectedIndex = at;
  select().dispatchEvent(new Event("change", { bubbles: true }));
}

function press(key: string, target: Element = control()) {
  const e = new KeyboardEvent("keydown", { key, bubbles: true, cancelable: true });
  target.dispatchEvent(e);
  return e;
}

/** A caller holding what it is told, as `keep` rewrites it. */
function teams(
  value = "",
  options: string[] = ["Ann", "Bo"],
  more: Partial<SelectOrAddProps> = {},
  keep = (told: string) => told,
) {
  const [held, setHeld] = createSignal(value);
  const [inUse, setInUse] = createSignal<readonly string[]>(options);
  const onValue = vi.fn((told: string) => void setHeld(keep(told)));
  const root = mount(() => <SelectOrAdd label="Team" value={held()} onValue={onValue} options={inUse()} {...more} />);
  return { root, held, setHeld, setInUse, onValue };
}

function adding(...given: Parameters<typeof teams>) {
  const caller = teams(...given);
  choose(ADD);
  return caller;
}

test("the list is the empty choice, the options, then the add choice, and a chosen option is told", () => {
  const { held, onValue } = teams();
  expect(drawn()).toEqual([NONE, "Ann", "Bo", ADD]);
  expect(chosen()).toBe(NONE);
  choose("Bo");
  expect(held()).toBe("Bo");
  expect(chosen()).toBe("Bo");
  choose(NONE);
  expect(onValue.mock.calls).toEqual([["Bo"], [""]]);
});

test("the words of the empty choice, the add choice and the back button are the caller's to set", () => {
  teams("", [], { empty: "None", add: "Another", back: "Return" });
  expect(drawn()).toEqual(["None", "Another"]);
  choose("Another");
  expect(button("Return").type).toBe("button");
});

test("choosing add swaps the list for an empty, focused text box under the same label", () => {
  const { held, onValue } = adding("Ann", undefined, { maxlength: 20 });
  expect(control().tagName).toBe("INPUT");
  expect(control().value).toBe("");
  expect(field("Team").maxLength).toBe(20);
  expect(document.activeElement).toBe(control());
  expect(onValue.mock.calls).toEqual([[""]]);
  type("Team", "Cy");
  expect(held()).toBe("Cy");
});

test("add works with no options at all", () => {
  const { held } = teams("", []);
  expect(drawn()).toEqual([NONE, ADD]);
  choose(ADD);
  type("Team", "Ann");
  expect(held()).toBe("Ann");
});

test("an option worded as the add or empty choice is an ordinary value", () => {
  const { held } = teams("", [ADD, NONE]);
  select().selectedIndex = 1;
  select().dispatchEvent(new Event("change", { bubbles: true }));
  expect(held()).toBe(ADD);
  expect(listing()).toBe(true);
  expect(select().selectedIndex).toBe(1);
});

test("an option keeps its inner spaces when chosen", () => {
  const { held } = teams("", ["Ann  Lee"]);
  choose("Ann  Lee");
  expect(held()).toBe("Ann  Lee");
});

for (const [way, leave] of [
  ["the back button", () => button(BACK).click()],
  ["Escape in the box", () => press("Escape")],
  ["Escape on the back button", () => press("Escape", button(BACK))],
] as const) {
  test(`${way} restores the value held before and focuses the list`, () => {
    const { onValue } = adding("Bo");
    type("Team", "Cy");
    leave();
    expect(listing()).toBe(true);
    expect(chosen()).toBe("Bo");
    expect(drawn()).toEqual([NONE, "Ann", "Bo", ADD]);
    expect(document.activeElement).toBe(control());
    expect(onValue.mock.calls).toEqual([[""], ["Cy"], ["Bo"]]);
  });
}

test("Escape while composing, or already handled, leaves the text box open", () => {
  adding();
  const composing = new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true, isComposing: true });
  control().dispatchEvent(composing);
  expect(composing.defaultPrevented).toBe(false);
  control().addEventListener("keydown", (e) => e.preventDefault());
  press("Escape");
  expect(listing()).toBe(false);
});

test("Escape in the text box is spent there, leaving a Dialog around it open", () => {
  const onClose = vi.fn();
  mount(() => (
    <Dialog title="Edit" onClose={onClose}>
      <SelectOrAdd label="Team" value="" onValue={() => {}} options={[]} />
    </Dialog>
  ));
  expect(press("Escape").defaultPrevented, "the list leaves Escape to the dialog").toBe(false);
  choose(ADD);
  expect(press("Escape").defaultPrevented).toBe(true);
  expect(listing()).toBe(true);
  expect(onClose).not.toHaveBeenCalled();
});

test("a value outside the options is listed after them, and can be chosen again after another is", () => {
  const { held } = teams("Old", ["Ann", "", "Ann"]);
  expect(drawn()).toEqual([NONE, "Ann", "Old", ADD]);
  expect(chosen()).toBe("Old");
  choose("Ann");
  expect(drawn()).toEqual([NONE, "Ann", "Old", ADD]);
  choose("Old");
  expect(held()).toBe("Old");
});

test("the caller's value stays listed when another part of the object holding it changes", () => {
  const [person, setPerson] = createSignal({ name: "", team: "Old" });
  mount(() => (
    <SelectOrAdd
      label="Team"
      value={person().team}
      onValue={(team) => setPerson({ ...person(), team })}
      options={["Ann"]}
    />
  ));
  choose("Ann");
  setPerson({ ...person(), name: "Jo" });
  expect(drawn()).toEqual([NONE, "Ann", "Old", ADD]);
});

test("the list shows the held value as options come, go and move", () => {
  const { setInUse, setHeld } = teams("Bo");
  setInUse(["Al", "Ann", "Bo", "Cy"]);
  expect(chosen()).toBe("Bo");
  setInUse([]);
  expect(chosen()).toBe("Bo");
  setHeld("Cy");
  expect(chosen()).toBe("Cy");
});

test("the list goes back to the held value when the caller refuses a choice", () => {
  teams("Ann", undefined, {}, () => "Ann");
  choose("Bo");
  expect(chosen()).toBe("Ann");
});

type Caller = ReturnType<typeof teams>;

for (const [how, save, saved] of [
  ["the options gain the typed value", ({ setInUse }: Caller) => setInUse(["Ann", "Bo", "cy"]), "cy"],
  ["the caller folds the value and then the options", ({ setHeld, setInUse }: Caller) => {
    setHeld("Cy");
    setInUse(["Ann", "Bo", "Cy"]);
  }, "Cy"],
  ["the caller folds the options and then the value", ({ setHeld, setInUse }: Caller) => {
    setInUse(["Ann", "Bo", "Cy"]);
    setHeld("Cy");
  }, "Cy"],
  ["the caller folds both at once", ({ setHeld, setInUse }: Caller) =>
    batch(() => {
      setHeld("Cy");
      setInUse(["Ann", "Bo", "Cy"]);
    }), "Cy"],
  ["the caller clears the value", ({ setHeld }: Caller) => setHeld(""), NONE],
] as const) {
  test(`the text box closes to the list when ${how}, focus following from inside it`, () => {
    const caller = adding();
    type("Team", "cy");
    caller.onValue.mockClear();
    save(caller);
    expect(listing()).toBe(true);
    expect(chosen()).toBe(saved);
    expect(drawn().filter((words) => words?.toLowerCase() === "cy").length).toBeLessThanOrEqual(1);
    expect(document.activeElement).toBe(control());
    expect(caller.onValue).not.toHaveBeenCalled();
  });
}

test("a close the caller makes leaves focus alone when it was outside", () => {
  const { setInUse } = adding();
  type("Team", "Cy");
  const elsewhere = document.body.appendChild(document.createElement("button"));
  elsewhere.focus();
  setInUse(["Cy"]);
  expect(listing()).toBe(true);
  expect(document.activeElement).toBe(elsewhere);
});

test("options held in a store and changed in place close the text box too", () => {
  const [held, setHeld] = createSignal("");
  const [store, setStore] = createStore({ teams: ["Ann"] });
  mount(() => <SelectOrAdd label="Team" value={held()} onValue={setHeld} options={store.teams} />);
  choose(ADD);
  type("Team", "Cy");
  setStore("teams", 1, "Cy");
  expect(listing()).toBe(true);
  expect(chosen()).toBe("Cy");
});

test("typing through a value already in use leaves the text box open, across a refetch of the same options", () => {
  const { held, setInUse } = adding();
  for (const typed of ["A", "An", "Ann"]) type("Team", typed);
  setInUse(["Ann", "Bo"]);
  setInUse([]);
  setInUse(["Ann", "Bo"]);
  expect(listing()).toBe(false);
  type("Team", "Anna");
  expect(held()).toBe("Anna");
  expect(listing()).toBe(false);
});

test("a caller that trims as it goes neither closes the text box nor eats the space being typed", () => {
  const { held } = adding("", undefined, {}, (told) => told.trim());
  type("Team", "Cy");
  type("Team", "Cy ");
  expect(control().value).toBe("Cy ");
  type("Team", "Cy L");
  expect(held()).toBe("Cy L");
  expect(listing()).toBe(false);
});

test("a caller whose options include its own value keeps the text box open while typing", () => {
  const [held, setHeld] = createSignal("");
  mount(() => <SelectOrAdd label="Team" value={held()} onValue={setHeld} options={["Ann", held()]} />);
  choose(ADD);
  type("Team", "C");
  type("Team", "Cy");
  expect(listing()).toBe(false);
});

test("the label, hint, error and invalid state are the list's and the text box's alike", () => {
  const [error, setError] = createSignal("");
  const root = mount(() => (
    <SelectOrAdd label="Team" labelHidden hint="Who they work with" error={error()} class="mine" value="" onValue={() => {}} options={[]} />
  ));
  const described = () => document.getElementById(control().getAttribute("aria-describedby")!)!.textContent;
  expect(root.firstElementChild!.className).toBe("app-field mine");
  expect(root.querySelector("label")!.className).toBe("app-field__label app-visually-hidden");
  for (const open of [false, true]) {
    if (open) choose(ADD);
    setError("");
    expect([described(), control().getAttribute("aria-invalid")]).toEqual(["Who they work with", "false"]);
    setError("Too long");
    expect([described(), control().getAttribute("aria-invalid")]).toEqual(["Too long", "true"]);
  }
});

test("disabled covers the list, the text box and the back button", () => {
  const [disabled, setDisabled] = createSignal(true);
  mount(() => <SelectOrAdd label="Team" disabled={disabled()} value="" onValue={() => {}} options={[]} />);
  expect(control().disabled).toBe(true);
  setDisabled(false);
  choose(ADD);
  setDisabled(true);
  expect([control().disabled, button(BACK).disabled]).toEqual([true, true]);
});

test("a Form submits from the text box and not from the back button", () => {
  const act = vi.fn(async () => {});
  mount(() => (
    <Form act={act}>
      <SelectOrAdd label="Team" value="" onValue={() => {}} options={[]} />
    </Form>
  ));
  choose(ADD);
  expect(press("Enter").defaultPrevented, "Enter is left to the browser's implicit submission").toBe(false);
  expect(field("Team").form!.querySelector<HTMLButtonElement>(":is(button:not([type]), [type=submit])")!.textContent).toBe("Save");
  button(BACK).click();
  expect(act).not.toHaveBeenCalled();
  field("Team").form!.requestSubmit();
  expect(act).toHaveBeenCalledOnce();
});

function inForm(value = "", options = ["Ann", "Bo"], onSubmit = (_held: string) => {}) {
  const [held, setHeld] = createSignal(value);
  const [inUse, setInUse] = createSignal<readonly string[]>(options);
  const onValue = vi.fn(setHeld);
  const [shown, setShown] = createSignal(true);
  const root = mount(() => (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(held());
      }}
    >
      {shown() && <SelectOrAdd label="Team" value={held()} onValue={onValue} options={inUse()} />}
      <button>Save</button>
    </form>
  ));
  return { form: root.querySelector("form")!, held, setInUse, setShown, onValue };
}

for (const [what, typed, words] of [
  ["a value already in use", "Bo", "Bo"],
  ["nothing", "", NONE],
] as const) {
  test(`a submit with ${what} in the text box closes it to the list, telling the caller nothing more`, () => {
    const onSubmit = vi.fn();
    const { form, held, onValue } = inForm("Ann", undefined, onSubmit);
    choose(ADD);
    form.addEventListener("submit", () => onSubmit(held()));
    if (typed) type("Team", typed);
    onValue.mockClear();
    form.requestSubmit();
    expect(listing()).toBe(true);
    expect(chosen()).toBe(words);
    expect(document.activeElement).toBe(control());
    expect(onValue).not.toHaveBeenCalled();
    expect(onSubmit.mock.calls, "handlers before and after the component's own").toEqual([[typed], [typed]]);
  });
}

test("a submit from outside the text box closes it and leaves focus where it was", () => {
  const { form } = inForm();
  choose(ADD);
  button("Save").focus();
  form.requestSubmit();
  expect(listing()).toBe(true);
  expect(document.activeElement).toBe(button("Save"));
});

test("a submit with a new value keeps the text box open and focused, so a refused save can be corrected", () => {
  const { form, held } = inForm();
  choose(ADD);
  type("Team", "Cy");
  form.requestSubmit();
  expect(listing()).toBe(false);
  expect(document.activeElement).toBe(control());
  expect(held()).toBe("Cy");
});

test("the text box listens to its form only while it is open", () => {
  const { form, setShown } = inForm();
  const added = vi.spyOn(form, "addEventListener");
  const removed = vi.spyOn(form, "removeEventListener");
  const listening = () => added.mock.calls.length - removed.mock.calls.length;
  choose(ADD);
  expect(listening()).toBe(1);
  press("Escape");
  expect(listening()).toBe(0);
  choose(ADD);
  setShown(false);
  expect(added).toHaveBeenCalledTimes(2);
  expect(listening()).toBe(0);
});

test("a value the caller gave leaves the list once new options lack it and another is chosen", () => {
  const { setInUse } = teams("Old", ["Ann", "Old"]);
  choose("Ann");
  setInUse(["Old", "Ann"]);
  expect(drawn(), "the same options in another order").toEqual([NONE, "Old", "Ann", ADD]);
  setInUse(["Ann"]);
  expect(drawn()).toEqual([NONE, "Ann", ADD]);
  expect(chosen()).toBe("Ann");
});

test("a value outside the options stays listed as they load, and re-choosable across an equal refetch", () => {
  const { setInUse } = teams("Old", []);
  setInUse(["Ann", "Bo"]);
  expect(chosen()).toBe("Old");
  choose("Ann");
  setInUse(["Ann", "Bo"]);
  expect(drawn()).toEqual([NONE, "Ann", "Bo", "Old", ADD]);
  setInUse(["Ann"]);
  expect(drawn()).toEqual([NONE, "Ann", ADD]);
});

test("a save that swaps the held value for the typed one in the options lists only what is in use", () => {
  const { setInUse } = adding("Old", ["Ann", "Old"]);
  type("Team", "Cy");
  setInUse(["Ann", "Cy"]);
  expect(drawn()).toEqual([NONE, "Ann", "Cy", ADD]);
  expect(chosen()).toBe("Cy");
});

test("going back after the options changed restores the held value, listed and re-choosable", () => {
  const { setInUse } = teams("Old", ["Ann", "Bo"]);
  choose("Bo");
  choose(ADD);
  type("Team", "Cy");
  setInUse(["Ann"]);
  press("Escape");
  expect(chosen()).toBe("Bo");
  choose("Ann");
  expect(drawn()).toEqual([NONE, "Ann", "Bo", ADD]);
});

function clickOutside(focusing = true) {
  const save = document.createElement("button");
  document.body.append(save);
  save.addEventListener("click", (e) => e.stopPropagation());
  if (focusing) save.focus();
  save.click();
  save.remove();
}

for (const [what, typed, words] of [
  ["a value already in use", "Bo", "Bo"],
  ["nothing", "", NONE],
] as const) {
  test(`with no form, a click elsewhere with ${what} in the text box closes it, telling the caller nothing more`, () => {
    const { onValue } = adding("Ann");
    if (typed) type("Team", typed);
    onValue.mockClear();
    clickOutside();
    expect(listing()).toBe(true);
    expect(chosen()).toBe(words);
    expect(onValue).not.toHaveBeenCalled();
  });
}

test("with no form, a click elsewhere with a new value keeps the text box open", () => {
  const { held } = adding();
  type("Team", "Cy");
  clickOutside();
  expect(listing()).toBe(false);
  expect(held()).toBe("Cy");
});

test("with no form, a text selection dragged out of the text box leaves it open", () => {
  adding();
  type("Team", "Bo");
  clickOutside(false);
  expect(listing()).toBe(false);
});

test("with no form, the back button restores the held value even where a click leaves it unfocused", () => {
  const { held } = adding("Ann");
  control().blur();
  button(BACK).click();
  expect(listing()).toBe(true);
  expect(held()).toBe("Ann");
});

test("in a form, only a submit closes the text box, not a click elsewhere", () => {
  inForm();
  choose(ADD);
  clickOutside();
  expect(listing()).toBe(false);
});
