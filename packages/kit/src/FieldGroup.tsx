import { Show, createUniqueId } from "solid-js";
import type { JSX } from "solid-js";
import { cx } from "@wired-square/kit/core";

export interface FieldGroupProps {
  label: string;
  labelHidden?: boolean | undefined;
  hint?: string | undefined;
  /** Shown instead of the hint. */
  error?: string | undefined;
  class?: string | undefined;
  children: JSX.Element;
}

/** One label, hint and error over several controls, each still named by its own label. */
export function FieldGroup(props: FieldGroupProps) {
  const id = createUniqueId();
  const labelId = `${id}-label`;
  const noteId = `${id}-note`;
  const note = () => (props.error ? props.error : props.hint);

  return (
    <div
      role="group"
      class={cx("app-field app-field--group", props.class)}
      aria-labelledby={labelId}
      aria-describedby={note() ? noteId : undefined}
    >
      <span id={labelId} class={cx("app-field__label", props.labelHidden && "app-visually-hidden")}>
        {props.label}
      </span>
      {props.children}
      <Show when={note()}>
        <small id={noteId} class={cx("app-field__note", props.error && "app-field__note--bad")}>
          {note()}
        </small>
      </Show>
    </div>
  );
}
