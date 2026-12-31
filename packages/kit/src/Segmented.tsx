import { For, createUniqueId } from "solid-js";
import { cx } from "@wired-square/kit/core";

import type { Tone } from "./Notice";

export interface Segment<T extends string> {
  value: T;
  label: string;
  /** Its colour while chosen. */
  tone?: Tone | undefined;
}

export interface SegmentedProps<T extends string> {
  label: string;
  value: T;
  options: readonly Segment<T>[];
  onValue: (value: T) => void;
}

/** One of a few choices side by side, as a radio group. */
export function Segmented<T extends string>(props: SegmentedProps<T>) {
  const name = createUniqueId();
  return (
    <div class="app-segmented" role="radiogroup" aria-labelledby={name}>
      <span id={name} class="app-field__label">
        {props.label}
      </span>
      <div class="app-segmented__options">
        <For each={props.options}>
          {(option) => (
            <label
              class={cx(
                "app-segmented__option",
                option.tone && option.tone !== "neutral" && `app-segmented__option--${option.tone}`,
              )}
            >
              <input
                type="radio"
                class="app-visually-hidden"
                name={name}
                value={option.value}
                checked={props.value === option.value}
                onChange={() => props.onValue(option.value)}
              />
              {option.label}
            </label>
          )}
        </For>
      </div>
    </div>
  );
}
