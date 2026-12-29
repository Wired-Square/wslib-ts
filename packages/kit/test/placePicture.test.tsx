import { Show, createSignal } from "solid-js";
import { beforeEach, expect, test, vi } from "vitest";

import { PlacePicture, Refusal } from "../src/index";
import type { PlacePictureProps } from "../src/index";
import { button, field, mount, text, type } from "../src/testing";
import { forcedColours, read, rule } from "./css";

const context = { fillStyle: "", fillRect: vi.fn(), drawImage: vi.fn() };
const JPEG_WITH_EXIF = new Uint8Array([0xff, 0xd8, 0xff, 0xe1, 0, 4, 1, 2, 0xff, 0xda, 0, 2, 9, 0xff, 0xd9]);

beforeEach(() => {
  context.fillRect.mockReset();
  context.drawImage.mockReset();
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue(context as unknown as null);
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation((done) => done(new Blob([JPEG_WITH_EXIF])));
});

/** A photo 800 by 400 unless told otherwise, whose middle square starts at 200, in a frame 100 px a side. */
function place(props: Partial<PlacePictureProps> = {}, width = 800, height = 400) {
  const picture = { width, height, close: vi.fn() };
  const onPlaced = vi.fn(async (_square: Blob) => {});
  const [open, setOpen] = createSignal(true);
  mount(() => (
    <Show when={open()}>
      <PlacePicture picture={picture} onPlaced={onPlaced} onClose={() => setOpen(false)} {...props} />
    </Show>
  ));
  const frame = document.querySelector<HTMLElement>("[role=application]")!;
  frame.setPointerCapture = () => {};
  frame.getBoundingClientRect = () => new DOMRect(0, 0, 100, 100);
  const canvas = frame.querySelector("canvas")!;
  return {
    picture,
    onPlaced,
    open,
    frame,
    /** The square in the frame, in the picture's pixels, as its canvas is laid out. */
    shown: () => {
      const { width: wide, left, top } = canvas.style;
      const side = width / (parseFloat(wide) / 100);
      return [left, top].map((at) => Math.round((0 - parseFloat(at) / 100) * side)).concat(Math.round(side));
    },
    /** The square last drawn from the picture, and the side it was drawn at. */
    saved: () => {
      const [, x, y, side, , , , drawn] = context.drawImage.mock.lastCall!;
      return { square: [x, y, side].map(Math.round), drawn };
    },
    finger: (kind: string, pointerId: number, clientX: number, clientY: number, init: PointerEventInit = {}) =>
      frame.dispatchEvent(new PointerEvent(kind, { pointerId, clientX, clientY, buttons: 1, bubbles: true, ...init })),
    key: (name: string) => {
      const press = new KeyboardEvent("keydown", { key: name, bubbles: true, cancelable: true });
      frame.dispatchEvent(press);
      return press;
    },
  };
}

test("the slider and the arrow keys place the square that is saved, its EXIF gone, and the dialog closes", async () => {
  const p = place();
  expect(p.shown()).toEqual([200, 0, 400]);
  type("Size", "2");
  expect(field("Size").getAttribute("aria-valuetext")).toBe("200%");
  p.key("ArrowLeft");
  expect(p.key("ArrowUp").defaultPrevented).toBe(true);
  expect(p.key("Tab").defaultPrevented).toBe(false);
  expect(p.shown()).toEqual([310, 110, 200]);

  button("Use this picture").click();
  await vi.waitFor(() => expect(p.open()).toBe(false));
  expect(p.saved()).toEqual({ square: [310, 110, 200], drawn: 200 });
  const blob = p.onPlaced.mock.lastCall![0];
  expect(blob.type).toBe("image/jpeg");
  expect(blob.size).toBe(JPEG_WITH_EXIF.length - 6);
});

test("one finger moves the picture, no further than its edge, and only while it is down", () => {
  const p = place();
  p.finger("pointerdown", 1, 50, 50);
  p.finger("pointermove", 1, 25, 50);
  expect(p.shown()).toEqual([300, 0, 400]);
  p.finger("pointermove", 1, -900, 50);
  expect(p.shown()).toEqual([400, 0, 400]);
  p.finger("pointerup", 1, -900, 50);
  p.finger("pointermove", 1, 90, 90);
  expect(p.shown()).toEqual([400, 0, 400]);
});

test("another mouse button moves nothing, nor does a mouse whose release was never told", () => {
  const p = place();
  p.finger("pointerdown", 1, 50, 50, { button: 2, buttons: 2 });
  p.finger("pointermove", 1, 25, 50, { buttons: 2 });
  p.finger("pointerdown", 1, 50, 50);
  p.finger("pointermove", 1, 25, 50, { buttons: 0 });
  p.finger("pointermove", 1, 10, 50);
  expect(p.shown()).toEqual([200, 0, 400]);
});

test("two fingers size it about their middle, and lifting either leaves the other moving it with no jump", () => {
  for (const [lifted, left] of [
    [1, 2],
    [2, 1],
  ] as const) {
    const p = place();
    p.finger("pointerdown", 1, 40, 50);
    p.finger("pointerdown", 2, 60, 50);
    p.finger("pointermove", 2, 80, 50);
    expect(p.shown()).toEqual([280, 100, 200]);
    p.finger("pointerup", lifted, 0, 0);
    expect(p.shown()).toEqual([280, 100, 200]);
    const from = left === 2 ? 80 : 40;
    p.finger("pointermove", left, from, 50);
    expect(p.shown()).toEqual([280, 100, 200]);
    p.finger("pointermove", left, from - 10, 50);
    expect(p.shown()).toEqual([300, 100, 200]);
    button("Cancel").click();
  }
});

test("the wheel sizes it about the pointer and does not scroll the page, a trackpad's pinch counting tenfold", () => {
  const p = place();
  const wheel = (deltaY: number, ctrlKey = false) => {
    const turn = new WheelEvent("wheel", { deltaY, ctrlKey, clientX: 0, clientY: 0, bubbles: true, cancelable: true });
    p.frame.dispatchEvent(turn);
    expect(turn.defaultPrevented).toBe(true);
  };
  wheel(-400 * Math.LN2);
  expect(p.shown()).toEqual([200, 0, 200]);
  wheel(40 * Math.LN2, true);
  expect(p.shown()).toEqual([200, 0, 400]);
});

test("a refusal stays in the dialog with the placing kept, and the save can be tried again", async () => {
  const onPlaced = vi.fn().mockRejectedValueOnce(new Refusal("The picture is over 512 KB.")).mockResolvedValueOnce(undefined);
  const p = place({ onPlaced });
  p.key("ArrowRight");
  button("Use this picture").click();
  await vi.waitFor(() => expect(text()).toContain("The picture is over 512 KB."));
  expect(p.open()).toBe(true);
  expect(p.shown()).toEqual([180, 0, 400]);
  p.key("ArrowRight");
  button("Use this picture").click();
  await vi.waitFor(() => expect(p.open()).toBe(false));
  expect(p.saved().square).toEqual([160, 0, 400]);
});

test("a browser that cannot redraw it says so in the dialog", async () => {
  vi.mocked(HTMLCanvasElement.prototype.toBlob).mockImplementation((done) => done(null));
  const p = place();
  button("Use this picture").click();
  await vi.waitFor(() => expect(text()).toContain("That picture could not be redrawn. Try another."));
  expect(p.onPlaced).not.toHaveBeenCalled();
});

test("while it saves nothing moves or sizes it, and a finger still down then carries on with no jump", async () => {
  let refuse!: (because: Refusal) => void;
  const p = place({ onPlaced: () => new Promise((_, reject) => (refuse = reject)) });
  p.finger("pointerdown", 1, 50, 50);
  button("Use this picture").click();
  await vi.waitFor(() => expect(refuse).toBeTruthy());
  expect(p.frame.getAttribute("aria-disabled")).toBe("true");
  expect(field("Size").disabled).toBe(true);
  p.key("ArrowLeft");
  type("Size", "2");
  p.finger("pointermove", 1, 25, 50);
  p.frame.dispatchEvent(new WheelEvent("wheel", { deltaY: -100 }));
  expect(p.shown()).toEqual([200, 0, 400]);

  refuse(new Refusal("No."));
  await vi.waitFor(() => expect(p.frame.getAttribute("aria-disabled")).toBe("false"));
  expect(field("Size").disabled).toBe(false);
  p.finger("pointermove", 1, 20, 50);
  expect(p.shown()).toEqual([220, 0, 400]);
});

test("cancelling saves nothing, and the picture is closed once, when the dialog goes", () => {
  const p = place();
  expect(p.picture.close).not.toHaveBeenCalled();
  button("Cancel").click();
  expect(p.open()).toBe(false);
  expect(p.picture.close).toHaveBeenCalledOnce();
  expect(p.onPlaced).not.toHaveBeenCalled();
});

test("it says and draws what it is told: words, mask, most size and background", async () => {
  const p = place({ title: "Place the logo", verb: "Use this logo", hint: "Drag it.", mask: "square", size: 96, background: "navy" });
  expect(document.querySelector("dialog h2")!.textContent).toBe("Place the logo");
  expect(text()).toContain("Drag it.");
  expect(p.frame.className).toBe("app-place-picture");
  expect(context.fillStyle, "the frame shows what will be saved").toBe("navy");
  context.fillStyle = "";
  button("Use this logo").click();
  await vi.waitFor(() => expect(p.open()).toBe(false));
  expect(context.fillStyle).toBe("navy");
  expect(p.saved().drawn).toBe(96);
});

test("by default the mask is a circle, the background white and the side at most 512", async () => {
  const p = place({}, 3000, 2000);
  expect(p.frame.className).toBe("app-place-picture app-place-picture--circle");
  button("Use this picture").click();
  await vi.waitFor(() => expect(p.open()).toBe(false));
  expect(context.fillStyle).toBe("white");
  expect(p.saved()).toEqual({ square: [500, 0, 2000], drawn: 512 });
});

test("a picture too small to size has its slider disabled", () => {
  place({}, 120, 100);
  expect(field("Size").disabled).toBe(true);
});

test("a touch on the frame does not scroll, and under forced colours the mask is drawn in system colours", () => {
  const css = read("kit.css");
  expect(rule(css, ".app-place-picture")).toMatch(/touch-action: none;[^}]*forced-color-adjust: none;/);
  const mask = rule(forcedColours(css), ".app-place-picture--circle::after");
  expect(mask).toMatch(/border-color: CanvasText;\s*box-shadow: 0 0 0 20rem Canvas;/);
});
