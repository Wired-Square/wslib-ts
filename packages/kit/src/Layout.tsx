import { splitProps } from "solid-js";
import type { JSX } from "solid-js";
import { Dynamic } from "solid-js/web";
import { cx } from "@wired-square/kit/core";

export type Space = "xs" | "sm" | "md" | "lg" | "xl";

export type LayoutElement = "div" | "section" | "header" | "footer" | "nav" | "ul" | "ol" | "li" | "dl" | "fieldset" | "span";

export interface FlexItemProps {
  /** Takes the space left in the `Row` or `Stack` around it, sharing it equally with others that grow. */
  grow?: boolean | undefined;
  /** May be narrower than its content in the `Row` around it. */
  shrink?: boolean | undefined;
}

export const flexItem = (props: FlexItemProps) => cx(props.grow && "app-grow", props.shrink && "app-shrink");

interface BoxProps extends JSX.HTMLAttributes<HTMLElement> {
  /** `div` by default. */
  as?: LayoutElement | undefined;
  gap?: Space | undefined;
}

export interface StackProps extends BoxProps, FlexItemProps {}

/** Children one under another. */
export function Stack(props: StackProps) {
  const [own, rest] = splitProps(props, ["as", "gap", "grow", "shrink", "class"]);
  return <Dynamic component={own.as ?? "div"} {...rest} class={cx("app-stack", flexItem(own), own.class)} data-gap={own.gap} />;
}

export interface RowProps extends StackProps {
  /** `centre` by default. */
  align?: "start" | "end" | "baseline" | "stretch" | undefined;
  justify?: "centre" | "end" | "between" | undefined;
  wrap?: boolean | undefined;
  /** Sits in a line of text, as an icon beside its words. */
  inline?: boolean | undefined;
}

/** Children side by side. */
export function Row(props: RowProps) {
  const [own, rest] = splitProps(props, ["as", "gap", "align", "justify", "wrap", "inline", "grow", "shrink", "class"]);
  return (
    <Dynamic
      component={own.as ?? "div"}
      {...rest}
      class={cx("app-row", own.wrap && "app-row--wrap", own.inline && "app-row--inline", flexItem(own), own.class)}
      data-gap={own.gap}
      data-align={own.align}
      data-justify={own.justify}
    />
  );
}

export interface GridProps extends BoxProps {
  /** The most columns, each at least `--app-grid-column-min` wide; a narrower container gets fewer. */
  columns: 2 | 3 | 4;
}

export function Grid(props: GridProps) {
  const [own, rest] = splitProps(props, ["as", "gap", "columns", "class"]);
  return (
    <Dynamic
      component={own.as ?? "div"}
      {...rest}
      class={cx("app-grid", own.class)}
      data-gap={own.gap}
      data-columns={own.columns}
    />
  );
}

export interface GridSpanProps extends JSX.HTMLAttributes<HTMLElement> {
  as?: LayoutElement | undefined;
}

/** A child of a `Grid` that takes a whole row. */
export function GridSpan(props: GridSpanProps) {
  const [own, rest] = splitProps(props, ["as", "class"]);
  return <Dynamic component={own.as ?? "div"} {...rest} class={cx("app-grid__span", own.class)} />;
}
