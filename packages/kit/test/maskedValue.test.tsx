import { createSignal } from "solid-js";
import { expect, test, vi } from "vitest";

import { IconSet, MaskedValue, maskPartial } from "../src/index";
import { mount } from "../src/testing";
import { read, rule } from "./css";

const SECRET = "RD04A1B2C301";
const eye = (root: HTMLElement) => root.querySelector("button")!;
const shown = (root: HTMLElement) => root.querySelector(".app-text")!.textContent;
const fire = (target: Element, event: Event) => {
  target.dispatchEvent(event);
  return event;
};
const pointer = (type: string) => new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 1 });
const key = (type: string, name: string) => new KeyboardEvent(type, { key: name, bubbles: true, cancelable: true });

const revealable = () => mount(() => <MaskedValue value={SECRET} label="card key" canReveal />);

test("maskPartial leaves the ends, and is as wide whatever the length", () => {
  expect(maskPartial(SECRET)).toBe("RD••••••01");
  expect(maskPartial(SECRET, 3)).toBe("RD0••••••301");
  for (const value of ["", "a", "abcd", "abcde", "a".repeat(80)]) expect(maskPartial(value), value).toHaveLength(10);
});

test("maskPartial hides whole a value its ends would give away, and every value when it leaves none", () => {
  expect(maskPartial("abcd")).toBe("••••••••••");
  expect(maskPartial(SECRET, 0)).toBe("••••••");
});

test("someone who cannot reveal a value gets the same markup for one of any length", () => {
  const html = (value: string, edges?: number) => mount(() => <MaskedValue value={value} label="card key" edges={edges} />).innerHTML;
  expect(html("a")).toBe(html(SECRET.repeat(5)));
  expect(html("RD01x01", 2)).toBe(html(SECRET, 2));
  expect(html(SECRET)).not.toContain("button");
});

test("at rest the value is in no text or attribute, and only its ends are read out when they are drawn", () => {
  expect(revealable().innerHTML).not.toContain(SECRET);
  const name = (edges?: number) =>
    mount(() => <MaskedValue value={SECRET} label="card key" edges={edges} />).querySelector('[role="img"]')!.getAttribute("aria-label");
  expect(name()).toBe("card key (masked)");
  expect(name(2)).toBe("card key (masked) RD…01");
});

test("the value shows while the pointer holds the button, and never in an attribute", () => {
  for (const end of ["pointerup", "pointercancel", "lostpointercapture"]) {
    const root = revealable();
    fire(eye(root), pointer("pointerdown"));
    expect(shown(root)).toBe(SECRET);
    expect(eye(root).getAttribute("aria-pressed")).toBe("true");
    expect([...root.querySelectorAll("*")].flatMap((el) => [...el.attributes]).filter(({ value }) => value.includes(SECRET))).toEqual([]);
    fire(eye(root), pointer(end));
    expect(shown(root), end).toBe("••••••");
  }
});

test("Space or Enter holds it too, until the key or the focus goes, without clicking what is around it", () => {
  const around = vi.fn();
  const root = mount(() => (
    <div onClick={around} onKeyDown={around}>
      <MaskedValue value={SECRET} label="card key" canReveal />
    </div>
  ));
  for (const name of [" ", "Enter"]) {
    expect(fire(eye(root), key("keydown", name)).defaultPrevented).toBe(true);
    expect(shown(root)).toBe(SECRET);
    fire(eye(root), key("keyup", name));
    expect(shown(root)).toBe("••••••");
  }
  fire(eye(root), key("keydown", " "));
  fire(eye(root), new FocusEvent("blur"));
  expect(shown(root)).toBe("••••••");
  eye(root).click();
  expect(around).not.toHaveBeenCalled();
  expect(fire(eye(root), key("keydown", "Tab")).defaultPrevented).toBe(false);
  expect(shown(root)).toBe("••••••");
});

test("a value held as the right to see it is taken away is masked, and stays so when it is given back", () => {
  const [canReveal, setCanReveal] = createSignal(true);
  const root = mount(() => <MaskedValue value={SECRET} label="card key" canReveal={canReveal()} />);
  fire(eye(root), pointer("pointerdown"));
  setCanReveal(false);
  expect(shown(root)).toBe("••••••");
  setCanReveal(true);
  expect(shown(root)).toBe("••••••");
});

test("the button draws the masked glyph at rest and the revealed one while held, both the IconSet's", () => {
  const root = mount(() => (
    <IconSet icons={{ masked: () => <i>shut</i>, revealed: () => <i>open</i> }}>
      <MaskedValue value={SECRET} label="card key" canReveal />
    </IconSet>
  ));
  expect(eye(root).textContent).toBe("shut");
  fire(eye(root), pointer("pointerdown"));
  expect(eye(root).textContent).toBe("open");
});

test("the page's letter spacing is not inherited, as the width set in ch would then cut the value short", () => {
  const drawn = mount(() => <MaskedValue value={SECRET} label="card key" edges={2} />).querySelector(".app-masked > .app-text")!;
  expect((drawn as HTMLElement).style.width).toBe("10ch");
  expect(rule(read("kit.css"), ".app-masked > .app-text")).toContain("letter-spacing: 0;");
});
