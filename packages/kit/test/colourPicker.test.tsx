import { createSignal } from "solid-js";
import { expect, test, vi } from "vitest";

import { Button, ColourPicker } from "../src/index";
import type { ColourPickerProps } from "../src/index";
import { button, field, mount, type } from "../src/testing";
import { forcedColours, read, rule } from "./css";

function picker(props: Partial<ColourPickerProps> = {}, start = "#ff0000") {
  const [value, setValue] = createSignal(start);
  const onValue = vi.fn(setValue);
  mount(() => <ColourPicker label="Colour" value={value()} onValue={onValue} {...props} />);
  return {
    onValue,
    setValue,
    swatch: () => document.querySelector<HTMLButtonElement>("button[aria-label=Colour]")!,
    panel: () => document.querySelector<HTMLElement>("[role=dialog]"),
    wheel: () => document.querySelector<HTMLElement>("[role=slider]")!,
    open() {
      this.swatch().click();
    },
  };
}

const key = (target: Element, k: string, shiftKey = false) =>
  target.dispatchEvent(new KeyboardEvent("keydown", { key: k, shiftKey, bubbles: true, cancelable: true }));

test("the swatch is named by its label, reads its hex, and opens a panel of the same name that a second press closes", () => {
  const p = picker();
  const swatch = p.swatch();
  expect(document.getElementById(swatch.getAttribute("aria-describedby")!)!.textContent).toBe("#ff0000");
  expect(swatch.getAttribute("aria-expanded")).toBe("false");
  p.open();
  expect(p.panel()!.getAttribute("aria-label")).toBe("Colour");
  expect(swatch.getAttribute("aria-expanded")).toBe("true");
  expect(document.activeElement).toBe(p.wheel());
  p.open();
  expect(p.panel()).toBeNull();
});

test("Escape closes the panel and returns focus to the swatch", () => {
  const p = picker();
  p.open();
  key(p.wheel(), "Escape");
  expect(p.panel()).toBeNull();
  expect(document.activeElement).toBe(p.swatch());
});

test("a disabled swatch keeps its colour and name and does not open", () => {
  const p = picker({ disabled: true });
  expect(p.swatch().disabled).toBe(true);
  expect(p.swatch().querySelector<HTMLElement>(".app-colour-picker__chip")!.style.backgroundColor).toBe("rgb(255, 0, 0)");
  p.open();
  expect(p.panel()).toBeNull();
});

test("a whole typed hex is emitted in lower case, a partial one not at all and left as typed", () => {
  const p = picker();
  p.open();
  type("Hex", "#00f");
  expect(p.onValue).not.toHaveBeenCalled();
  expect(field("Hex").value).toBe("#00f");
  type("Hex", "00FF80");
  expect(p.onValue).toHaveBeenLastCalledWith("#00ff80");
  expect(field("Hex").value).toBe("00FF80");
});

test("a typed colour below full value is emitted as typed, and the wheel shows its hue and saturation", () => {
  const p = picker();
  p.open();
  type("Hex", "#804040");
  expect(p.onValue).toHaveBeenLastCalledWith("#804040");
  expect(p.wheel().getAttribute("aria-valuetext")).toBe("Hue 0°, saturation 50%");
  expect(field("Hex").value).toBe("#804040");
});

test("the arrow keys step hue and saturation by 1, or 10 with Shift, and the hex field follows", () => {
  const p = picker();
  p.open();
  const wheel = p.wheel();
  key(wheel, "ArrowRight", true);
  expect(p.onValue).toHaveBeenLastCalledWith("#ff2a00");
  expect(wheel.getAttribute("aria-valuetext")).toBe("Hue 10°, saturation 100%");
  key(wheel, "ArrowDown");
  key(wheel, "ArrowLeft");
  expect(wheel.getAttribute("aria-valuetext")).toBe("Hue 9°, saturation 99%");
  expect(wheel.getAttribute("aria-valuenow")).toBe("9");
  key(wheel, "ArrowLeft", true);
  expect(wheel.getAttribute("aria-valuetext")).toBe("Hue 359°, saturation 99%");
  key(wheel, "ArrowUp", true);
  expect(p.onValue).toHaveBeenLastCalledWith("#ff0004");
  expect(field("Hex").value).toBe("#ff0004");
});

test("a press on the wheel picks the colour under it, and a drag keeps picking while the pointer is captured", () => {
  const p = picker();
  p.open();
  const wheel = p.wheel();
  wheel.getBoundingClientRect = () => ({ left: 0, top: 0, width: 200, height: 200 }) as DOMRect;
  let captured: number | undefined;
  wheel.setPointerCapture = (id) => (captured = id);
  wheel.hasPointerCapture = (id) => captured === id;
  const pointer = (type: string, clientX: number, clientY: number) =>
    wheel.dispatchEvent(new PointerEvent(type, { pointerId: 1, button: 0, clientX, clientY, bubbles: true, cancelable: true }));

  pointer("pointerdown", 200, 100);
  expect(p.onValue).toHaveBeenLastCalledWith("#80ff00");
  expect(captured).toBe(1);
  pointer("pointermove", 100, 400);
  expect(p.onValue).toHaveBeenLastCalledWith("#00ffff");
  pointer("pointermove", 100, 100);
  expect(p.onValue).toHaveBeenLastCalledWith("#ffffff");
  expect(wheel.getAttribute("aria-valuetext")).toMatch(/, saturation 0%$/);

  captured = undefined;
  p.onValue.mockClear();
  pointer("pointermove", 200, 100);
  expect(p.onValue).not.toHaveBeenCalled();
});

test("a preset emits its colour, and the one equal to the value is pressed", () => {
  const p = picker({
    presets: [
      { value: "#FF0000", label: "Red" },
      { value: "#0000ff", label: "Blue" },
    ],
  });
  p.open();
  const preset = (label: string) => document.querySelector<HTMLButtonElement>(`button[aria-label=${label}]`)!;
  expect(preset("Red").getAttribute("aria-pressed")).toBe("true");
  expect(preset("Blue").getAttribute("aria-pressed")).toBe("false");
  preset("Blue").click();
  expect(p.onValue).toHaveBeenLastCalledWith("#0000ff");
  expect(preset("Blue").getAttribute("aria-pressed")).toBe("true");
  expect(preset("Red").getAttribute("aria-pressed")).toBe("false");
});

test("the brightness emits an integer and leaves the hex alone, and dims the swatch from a quarter at min", () => {
  const [level, setLevel] = createSignal(0);
  const onLevel = vi.fn(setLevel);
  const p = picker({
    get brightness() {
      return { value: level(), min: 0, max: 100, onValue: onLevel };
    },
  });
  const chip = p.swatch().querySelector<HTMLElement>(".app-colour-picker__chip")!;
  expect(chip.style.opacity).toBe("0.25");
  p.open();
  const range = field("Brightness");
  expect([range.type, range.min, range.max, range.step]).toEqual(["range", "0", "100", "1"]);
  type("Brightness", "60");
  expect(onLevel).toHaveBeenLastCalledWith(60);
  expect(chip.style.opacity).toBe("0.7");
  expect(p.onValue).not.toHaveBeenCalled();
});

test("a value changed from outside shows in the field and on the wheel, and an invalid one keeps the last valid colour", () => {
  const p = picker();
  p.open();
  p.setValue("#00ff00");
  expect(field("Hex").value).toBe("#00ff00");
  expect(p.wheel().getAttribute("aria-valuetext")).toBe("Hue 120°, saturation 100%");
  for (const partial of ["#00f", "", "not a colour"]) expect(() => p.setValue(partial)).not.toThrow();
  expect(field("Hex").value).toBe("#00ff00");
  expect(p.wheel().getAttribute("aria-valuetext")).toBe("Hue 120°, saturation 100%");
  expect(p.onValue).not.toHaveBeenCalled();
});

test("an invalid value on first render shows white", () => {
  const p = picker({}, "oops");
  expect(document.getElementById(p.swatch().getAttribute("aria-describedby")!)!.textContent).toBe("#ffffff");
  p.open();
  expect(field("Hex").value).toBe("#ffffff");
  expect(p.wheel().getAttribute("aria-valuetext")).toBe("Hue 0°, saturation 0%");
});

test("children render below the controls", () => {
  const p = picker({ children: <Button>Save</Button> });
  p.open();
  expect(p.panel()!.querySelector(".app-colour-picker__footer")!.contains(button("Save"))).toBe(true);
});

test("the panel leaves the range input's arrow keys to it", () => {
  const p = picker({ brightness: { value: 5, min: 0, max: 10, onValue: () => {} } });
  p.open();
  const arrow = new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true, cancelable: true });
  field("Brightness").dispatchEvent(arrow);
  expect(arrow.defaultPrevented).toBe(false);
});

test("a touch drag on the wheel does not scroll, and under forced colours the colours stay while edges take system colours", () => {
  const css = read("kit.css");
  expect(rule(css, ".app-colour-picker__wheel")).toMatch(/touch-action: none;\s*forced-color-adjust: none;/);
  for (const content of [".app-colour-picker__chip", ".app-colour-picker__preset"]) {
    expect(rule(css, content), content).toMatch(/forced-color-adjust: none;/);
  }
  expect(rule(forcedColours(css), '.app-colour-picker__preset[aria-pressed="true"]')).toMatch(/border-color: CanvasText;/);
});

test("inside a form, Enter in the Hex field and a press on the swatch or a preset submit nothing", () => {
  const onSubmit = vi.fn((e: SubmitEvent) => e.preventDefault());
  mount(() => (
    <form onSubmit={onSubmit}>
      <ColourPicker label="Colour" value="#ff0000" onValue={() => {}} presets={[{ value: "#0000ff", label: "Blue" }]} />
    </form>
  ));
  document.querySelector<HTMLButtonElement>("button[aria-label=Colour]")!.click();
  document.querySelector<HTMLButtonElement>("button[aria-label=Blue]")!.click();
  const enter = new KeyboardEvent("keydown", { key: "Enter", bubbles: true, cancelable: true });
  field("Hex").dispatchEvent(enter);
  expect(enter.defaultPrevented).toBe(true);
  expect(onSubmit).not.toHaveBeenCalled();
});
