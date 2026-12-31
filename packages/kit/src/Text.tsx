import { splitProps } from "solid-js";
import type { JSX } from "solid-js";
import { Dynamic } from "solid-js/web";
import { cx } from "@wired-square/kit/core";

import { flexItem } from "./Layout";
import type { FlexItemProps } from "./Layout";

export type TextSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl";

export type TextTone = "ink" | "muted" | "subtle" | "accent" | "good" | "warn" | "bad";

export type TextElement = "span" | "p" | "div" | "strong" | "small" | "code" | "dt" | "dd" | "li" | "h1" | "h2" | "h3" | "h4";

export interface TextProps extends JSX.HTMLAttributes<HTMLElement>, FlexItemProps {
  /** `span` by default. */
  as?: TextElement | undefined;
  /** The line's own size by default. */
  size?: TextSize | undefined;
  /** The line's own colour by default; `ink` is the default ink whatever that is. */
  tone?: TextTone | undefined;
  weight?: "medium" | undefined;
  mono?: boolean | undefined;
  italic?: boolean | undefined;
  /** Upper case, spaced and medium weight, as a column heading or a group's caption. */
  caps?: boolean | undefined;
  /** One line, cut short with an ellipsis where it runs out of room, a flex item included. */
  truncate?: boolean | undefined;
  /** Tabular figures, so numbers line up down a column. */
  numeric?: boolean | undefined;
}

export function Text(props: TextProps) {
  const [own, rest] = splitProps(props, ["as", "size", "tone", "weight", "mono", "italic", "caps", "truncate", "numeric", "grow", "shrink", "class"]);
  return (
    <Dynamic
      component={own.as ?? "span"}
      {...rest}
      class={cx(
        "app-text",
        own.mono && "app-text--mono",
        own.italic && "app-text--italic",
        own.caps && "app-text--caps",
        own.truncate && "app-text--truncate",
        own.numeric && "numeric",
        flexItem(own),
        own.class,
      )}
      data-size={own.size}
      data-tone={own.tone}
      data-weight={own.weight}
    />
  );
}
