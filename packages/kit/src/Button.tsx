import { splitProps } from "solid-js";
import type { JSX } from "solid-js";
import { cx } from "@wired-square/kit/core";

/** `danger` is an irreversible act, read from `--app-alert` rather than `--app-bad`; `link` is an action inside prose. */
export type ButtonTone = "default" | "primary" | "danger" | "plain" | "link";

export interface ButtonProps extends JSX.ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: ButtonTone | undefined;
  /** Disables the button and announces why; the label stays the caller's. */
  pending?: boolean | undefined;
  /** 28px tall at any text size, for a table row or a toolbar. */
  size?: "compact" | undefined;
}

/** `type` defaults to `"button"`: HTML's submit default makes a Cancel inside a form submit it. */
export function Button(props: ButtonProps) {
  const [own, rest] = splitProps(props, ["tone", "pending", "size", "class", "type"]);

  return (
    <button
      {...rest}
      type={own.type ?? "button"}
      class={cx(
        "app-btn",
        own.tone && own.tone !== "default" && `app-btn--${own.tone}`,
        own.size && `app-btn--${own.size}`,
        own.class,
      )}
      disabled={rest.disabled || own.pending}
      aria-busy={own.pending ? "true" : "false"}
    />
  );
}

export interface IconButtonProps extends Omit<ButtonProps, "tone" | "aria-label" | "title"> {
  /** The glyph's words: its accessible name and its tooltip. */
  label: string;
  /** An inline `<svg>`, drawn in `currentColor`. */
  children: JSX.Element;
}

export function IconButton(props: IconButtonProps) {
  const [own, rest] = splitProps(props, ["label", "class"]);
  return (
    <Button {...rest} tone="plain" class={cx("app-btn--icon", own.class)} aria-label={own.label} title={own.label} />
  );
}
