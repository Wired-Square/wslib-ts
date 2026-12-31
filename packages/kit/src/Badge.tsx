import type { JSX } from "solid-js";
import { cx } from "@wired-square/kit/core";

import type { Tone } from "./Notice";

export interface BadgeProps {
  tone: Tone;
  /** Filled with the tone, for a badge that has to stand out from its neighbours. */
  variant?: "solid" | undefined;
  /** What the word means, on hover; the word itself has to stand alone. */
  title?: string | undefined;
  class?: string | undefined;
  children: JSX.Element;
}

export function Badge(props: BadgeProps) {
  return (
    <span
      class={cx(
        "app-badge",
        props.tone !== "neutral" && `app-badge--${props.tone}`,
        props.variant && `app-badge--${props.variant}`,
        props.class,
      )}
      title={props.title}
    >
      {props.children}
    </span>
  );
}

export function Badges(props: { children: JSX.Element }) {
  return <span class="app-badges">{props.children}</span>;
}
