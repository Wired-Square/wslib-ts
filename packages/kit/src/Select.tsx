import { Index, Show, createComputed, createEffect, createMemo, createUniqueId, on, splitProps } from "solid-js";
import type { JSX } from "solid-js";
import { cx } from "@wired-square/kit/core";

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
  disabled?: boolean | undefined;
}

export interface SelectProps<T extends string = string> extends JSX.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  /** Kept for a screen reader and `field()`, and not drawn: for a control under a column heading. */
  labelHidden?: boolean | undefined;
  hint?: string | undefined;
  /** Shown instead of the hint. */
  error?: string | undefined;
  /** Called with the value on every `change`, after the caller's own `onChange`. */
  onValue?: ((value: NoInfer<T>) => void) | undefined;
  /** Drawn instead of the children, for a single choice that follows `value` as they change. */
  options?: readonly SelectOption<T>[] | undefined;
}

/** A labelled `<select>`, its options its children or `options`. */
export function Select<T extends string = string>(props: SelectProps<T>) {
  const [own, rest] = splitProps(props, ["label", "labelHidden", "hint", "error", "class", "aria-describedby", "onValue", "options", "children"]);

  const id = createUniqueId();
  const noteId = `${id}-note`;
  const note = () => (own.error ? own.error : own.hint);

  let root!: HTMLDivElement;
  const select = () => root.querySelector("select")!;
  const offered = createMemo(() => own.options?.map((option) => option.value));

  // The browser moves a select's choice as its options come and go. A computed runs before the options are redrawn.
  let shown = "";
  createComputed(on(offered, () => (shown = select().value), { defer: true }));
  createEffect(
    on(
      offered,
      (values) => {
        if (!values) return;
        const kept = values.some((value) => value === shown) ? shown : own.options?.find((option) => !option.disabled)?.value;
        select().value = String(rest.value ?? kept ?? "");
      },
      { defer: true },
    ),
  );

  return (
    <div
      ref={root}
      class={cx("app-field", own.class)}
      onChange={(e) => own.onValue?.((e.target as HTMLSelectElement).value as NoInfer<T>)}
    >
      <label class={cx("app-field__label", own.labelHidden && "app-visually-hidden")} for={id}>
        {own.label}
      </label>
      <select
        {...rest}
        id={id}
        class="app-field__input"
        aria-invalid={own.error ? "true" : "false"}
        aria-describedby={[note() && noteId, own["aria-describedby"]].filter(Boolean).join(" ") || undefined}
        children={
          own.options ? (
            <Index each={own.options}>
              {(option) => (
                <option value={option().value} disabled={option().disabled}>
                  {option().label}
                </option>
              )}
            </Index>
          ) : (
            own.children
          )
        }
      />
      <Show when={note()}>
        <small id={noteId} class={cx("app-field__note", own.error && "app-field__note--bad")}>
          {note()}
        </small>
      </Show>
    </div>
  );
}
