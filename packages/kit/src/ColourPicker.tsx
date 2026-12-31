import { For, Show, createEffect, createMemo, createSignal, createUniqueId, on, onMount } from "solid-js";
import type { Accessor, JSX } from "solid-js";
import { hexToHueSaturation, hueSaturationToHex, normaliseHex } from "@wired-square/kit/core";

import { Field } from "./Field";
import { Popover } from "./Popover";

export interface ColourPreset {
  value: string;
  label: string;
}

/** A lightness kept apart from the hex, as for an RGB LED whose brightness is a separate setting. */
export interface ColourBrightness {
  value: number;
  min: number;
  max: number;
  onValue: (value: number) => void;
  /** "Brightness" by default. */
  label?: string | undefined;
}

export interface ColourPickerProps {
  /** Names the swatch and its panel. */
  label: string;
  value: string;
  /** Called with lower-case `#rrggbb`. */
  onValue: (hex: string) => void;
  presets?: readonly ColourPreset[] | undefined;
  brightness?: ColourBrightness | undefined;
  disabled?: boolean | undefined;
  /** Below the controls: the caller's action and its error. */
  children?: JSX.Element;
}

const WHITE = hueSaturationToHex(0, 0);
const WHEEL = `radial-gradient(closest-side, ${WHITE}, transparent), conic-gradient(${[0, 60, 120, 180, 240, 300, 0]
  .map((hue) => hueSaturationToHex(hue, 1))
  .join(", ")})`;

const STEPS: Record<string, [hue: number, saturation: number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowDown: [0, -1],
  ArrowUp: [0, 1],
};

const clamp = (n: number, low: number, high: number) => Math.min(high, Math.max(low, n));

/** A swatch that opens a hue and saturation wheel, a hex field, presets and an optional brightness. */
export function ColourPicker(props: ColourPickerProps) {
  const [open, setOpen] = createSignal(false);
  const shown = createMemo((last: string) => normaliseHex(props.value) ?? last, WHITE);
  const dimmed = () => {
    const b = props.brightness;
    if (!b) return undefined;
    return b.max > b.min ? 0.25 + 0.75 * clamp((b.value - b.min) / (b.max - b.min), 0, 1) : 1;
  };
  const hexId = createUniqueId();
  let swatch!: HTMLButtonElement;

  return (
    <>
      <button
        ref={swatch}
        type="button"
        class="app-colour-picker"
        aria-label={props.label}
        aria-describedby={hexId}
        aria-haspopup="dialog"
        aria-expanded={open()}
        disabled={props.disabled}
        onClick={() => setOpen(!open())}
      >
        <span class="app-colour-picker__chip" style={{ "background-color": shown(), opacity: dimmed() }} />
        <span id={hexId} class="app-visually-hidden">
          {shown()}
        </span>
      </button>
      <Show when={open()}>
        <Popover anchor={swatch} role="dialog" aria-label={props.label} onClose={() => setOpen(false)}>
          <Panel picker={props} shown={shown} />
        </Popover>
      </Show>
    </>
  );
}

function Panel(props: { picker: ColourPickerProps; shown: Accessor<string> }) {
  const [point, setPoint] = createSignal(hexToHueSaturation(props.shown())!);
  const [text, setText] = createSignal(props.shown());
  createEffect(
    on(
      props.shown,
      (hex) => {
        if (hex !== hueSaturationToHex(point().hue, point().saturation)) setPoint(hexToHueSaturation(hex)!);
        if (normaliseHex(text()) !== hex) setText(hex);
      },
      { defer: true },
    ),
  );

  const moveTo = (hue: number, saturation: number) => {
    setPoint({ hue: ((hue % 360) + 360) % 360, saturation: clamp(saturation, 0, 1) });
    props.picker.onValue(hueSaturationToHex(hue, saturation));
  };

  let wheel!: HTMLDivElement;
  onMount(() => {
    wheel.style.backgroundImage = WHEEL;
    wheel.focus();
  });

  const pick = (e: PointerEvent) => {
    const box = wheel.getBoundingClientRect();
    const radius = box.width / 2;
    const dx = e.clientX - box.left - radius;
    const dy = e.clientY - box.top - radius;
    moveTo(Math.round((Math.atan2(dx, -dy) * 180) / Math.PI), Math.min(1, Math.round((Math.hypot(dx, dy) / radius) * 100) / 100));
  };

  const angle = () => (point().hue * Math.PI) / 180;
  const degrees = () => Math.round(point().hue) % 360;
  const brightnessId = createUniqueId();

  return (
    <div class="app-colour-picker__panel">
      <div
        ref={wheel}
        class="app-colour-picker__wheel"
        role="slider"
        tabIndex={0}
        aria-label="Hue and saturation"
        aria-valuemin={0}
        aria-valuemax={359}
        aria-valuenow={degrees()}
        aria-valuetext={`Hue ${degrees()}°, saturation ${Math.round(point().saturation * 100)}%`}
        onKeyDown={(e) => {
          const step = STEPS[e.key];
          if (!step) return;
          e.preventDefault();
          const by = e.shiftKey ? 10 : 1;
          moveTo(Math.round(point().hue + step[0] * by), Math.round(point().saturation * 100 + step[1] * by) / 100);
        }}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          e.preventDefault();
          wheel.setPointerCapture(e.pointerId);
          wheel.focus();
          pick(e);
        }}
        onPointerMove={(e) => wheel.hasPointerCapture(e.pointerId) && pick(e)}
      >
        <span
          class="app-colour-picker__thumb"
          style={{
            left: `${50 + 50 * point().saturation * Math.sin(angle())}%`,
            top: `${50 - 50 * point().saturation * Math.cos(angle())}%`,
          }}
        />
      </div>
      <Field
        label="Hex"
        value={text()}
        spellcheck={false}
        autocomplete="off"
        onKeyDown={(e) => e.key === "Enter" && e.preventDefault()}
        onValue={(typed) => {
          setText(typed);
          const hex = normaliseHex(typed);
          if (hex) props.picker.onValue(hex);
        }}
      />
      <Show when={props.picker.presets?.length}>
        <div class="app-colour-picker__presets" role="group" aria-label="Presets">
          <For each={props.picker.presets}>
            {(preset) => {
              const hex = normaliseHex(preset.value);
              return (
                <button
                  type="button"
                  class="app-colour-picker__preset"
                  aria-label={preset.label}
                  title={preset.label}
                  aria-pressed={hex === props.shown()}
                  style={{ "background-color": hex }}
                  onClick={() => hex && props.picker.onValue(hex)}
                />
              );
            }}
          </For>
        </div>
      </Show>
      <Show when={props.picker.brightness}>
        {(brightness) => (
          <div>
            <label class="app-field__label" for={brightnessId}>
              {brightness().label ?? "Brightness"}
            </label>
            <div class="app-colour-picker__brightness">
              <input
                id={brightnessId}
                type="range"
                class="app-colour-picker__range"
                min={brightness().min}
                max={brightness().max}
                step={1}
                value={brightness().value}
                onInput={(e) => brightness().onValue(Math.round(e.currentTarget.valueAsNumber))}
              />
              <span class="app-colour-picker__level" aria-hidden="true">
                {brightness().value}
              </span>
            </div>
          </div>
        )}
      </Show>
      <div class="app-colour-picker__footer">{props.picker.children}</div>
    </div>
  );
}
