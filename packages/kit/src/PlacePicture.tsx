import { createEffect, createSignal, createUniqueId, onCleanup, untrack } from "solid-js";
import { cx } from "@wired-square/kit/core";

import { Confirm } from "./Confirm";
import { Text } from "./Text";
import { middleSquare, mostZoom, moved, paint, redrawnSquare, zoomOf, zoomed } from "./square";
import type { Point, Square } from "./square";

export interface PlacePictureProps {
  /** From `readPicture`. Closed when the dialog goes. */
  picture: ImageBitmap;
  /** Given a square JPEG. Resolve and the dialog closes; throw and it stays open with the refusal in it. */
  onPlaced: (square: Blob) => Promise<void> | void;
  onClose: () => void;
  /** The shape the picture will be shown in; what is saved is the whole square either way. `circle` by default. */
  mask?: "circle" | "square" | undefined;
  /** The most pixels a side of what is saved, 512 by default; a smaller picture is not enlarged. */
  size?: number | undefined;
  /** The CSS colour saved behind a picture's transparent parts, white by default. */
  background?: string | undefined;
  /** "Place your picture" by default. */
  title?: string | undefined;
  /** "Use this picture" by default. */
  verb?: string | undefined;
  /** How to move and size it, below the slider. */
  hint?: string | undefined;
}

/** Enough for the frame at its largest zoom, without drawing a whole phone photo. */
const SHOWN_SIDE = 1600;
const STEP = 0.05;
const ARROWS: Record<string, [dx: number, dy: number]> = {
  ArrowLeft: [STEP, 0],
  ArrowRight: [-STEP, 0],
  ArrowUp: [0, STEP],
  ArrowDown: [0, -STEP],
};

/** The middle of the first two fingers, and how far they are apart. */
function grip(fingers: Map<number, Point>) {
  const [a, b = a] = [...fingers.values()] as [Point, Point?];
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, apart: Math.hypot(a.x - b.x, a.y - b.y) };
}

/** A dialog that moves and sizes a picture in a square frame, and hands on the square that shows. */
export function PlacePicture(props: PlacePictureProps) {
  const picture = untrack(() => props.picture);
  const background = () => props.background ?? "white";
  const most = mostZoom(picture);
  const [square, setSquare] = createSignal(middleSquare(picture));
  const [saving, setSaving] = createSignal(false);
  const sizeId = createUniqueId();
  const fingers = new Map<number, Point>();
  let frame!: HTMLDivElement;
  let canvas!: HTMLCanvasElement;

  const change = (to: (now: Square) => Square) => {
    if (!saving()) setSquare(to);
  };
  const move = (dx: number, dy: number) => change((now) => moved(picture, now, dx, dy));
  const zoom = () => zoomOf(picture, square());
  const zoomTo = (to: number, at?: Point) => change((now) => zoomed(picture, now, to, at));

  createEffect(() => {
    const { width, height } = picture;
    const scale = Math.min(1, SHOWN_SIDE / Math.max(width, height));
    const shown = { width: Math.ceil(width * scale), height: Math.ceil(height * scale) };
    paint(canvas, picture, background(), { x: 0, y: 0, width, height }, shown);
  });
  onCleanup(() => picture.close());

  const inFrame = (e: MouseEvent): Point => {
    const box = frame.getBoundingClientRect();
    return { x: (e.clientX - box.x) / box.width, y: (e.clientY - box.y) / box.height };
  };
  const press = (e: PointerEvent) => {
    if (e.button !== 0) return;
    frame.setPointerCapture(e.pointerId);
    fingers.set(e.pointerId, inFrame(e));
  };
  const release = (e: PointerEvent) => fingers.delete(e.pointerId);
  const drag = (e: PointerEvent) => {
    // A context menu can swallow the `pointerup`.
    if (!e.buttons) release(e);
    if (!fingers.has(e.pointerId)) return;
    const before = grip(fingers);
    fingers.set(e.pointerId, inFrame(e));
    const after = grip(fingers);
    move(before.x - after.x, before.y - after.y);
    if (before.apart) zoomTo((zoom() * after.apart) / before.apart, after);
  };
  const wheel = (e: WheelEvent) => {
    e.preventDefault();
    // A trackpad pinch arrives as a ctrl-wheel with small deltas.
    zoomTo(zoom() * Math.exp((-e.deltaY * (e.ctrlKey ? 10 : 1)) / 400), inFrame(e));
  };
  const key = (e: KeyboardEvent) => {
    const by = ARROWS[e.key];
    if (!by) return;
    e.preventDefault();
    move(...by);
  };

  const place = async () => {
    setSaving(true);
    try {
      await props.onPlaced(await redrawnSquare(picture, square(), props.size ?? 512, background()));
    } finally {
      setSaving(false);
    }
  };
  const part = (length: number) => `${(length / square().side) * 100}%`;

  return (
    <Confirm
      title={props.title ?? "Place your picture"}
      verb={props.verb ?? "Use this picture"}
      tone="primary"
      act={place}
      onClose={props.onClose}
    >
      <div
        ref={frame}
        class={cx("app-place-picture", props.mask !== "square" && "app-place-picture--circle")}
        role="application"
        aria-label="Picture. The arrow keys move it."
        aria-disabled={saving()}
        tabIndex={0}
        onPointerDown={press}
        onPointerMove={drag}
        onPointerUp={release}
        onPointerCancel={release}
        on:wheel={wheel}
        onKeyDown={key}
      >
        <canvas
          ref={canvas}
          class="app-place-picture__picture"
          style={{
            width: part(picture.width),
            height: part(picture.height),
            left: part(-square().x),
            top: part(-square().y),
          }}
        />
      </div>
      <div class="app-place-picture__size">
        <label class="app-field__label" for={sizeId}>
          Size
        </label>
        <input
          id={sizeId}
          type="range"
          class="app-place-picture__range"
          min={1}
          max={most}
          step={0.01}
          disabled={saving() || most === 1}
          value={zoom()}
          aria-valuetext={`${Math.round(zoom() * 100)}%`}
          onInput={(e) => zoomTo(e.currentTarget.valueAsNumber)}
        />
      </div>
      <Text as="p" size="sm">
        {props.hint ?? "Drag the picture to move it. Pinch, scroll or use the slider to size it."}
      </Text>
    </Confirm>
  );
}
