import { For, Show, createComputed, createEffect, createMemo, createSignal, createUniqueId, on, untrack } from "solid-js";
import { cx } from "@wired-square/kit/core";

import { Button } from "./Button";
import { Row } from "./Layout";

export interface SelectOrAddProps {
  label: string;
  /** Kept for a screen reader and `field()`, and not drawn: for a control under a column heading. */
  labelHidden?: boolean | undefined;
  hint?: string | undefined;
  /** Shown instead of the hint. */
  error?: string | undefined;
  class?: string | undefined;
  disabled?: boolean | undefined;
  /** `""` is none given. One outside `options` is listed after them. */
  value: string;
  /** Called with the value chosen or typed, `""` when the text box opens, and the value held before when it is left. */
  onValue: (value: string) => void;
  /** The values already in use. The text box closes when a save brings the typed one into them. */
  options: readonly string[];
  /** The choice of no value; "Not given" by default. */
  empty?: string | undefined;
  /** The choice that opens the text box; "Add a new one…" by default. */
  add?: string | undefined;
  /** The button that leaves the text box; "Back to the list" by default. */
  back?: string | undefined;
  /** The text box's. */
  maxlength?: number | undefined;
}

/** A labelled `<select>` of the values already in use, its last choice a text box for a new one. */
export function SelectOrAdd(props: SelectOrAddProps) {
  const id = createUniqueId();
  const noteId = `${id}-note`;
  const note = () => (props.error ? props.error : props.hint);

  let root!: HTMLDivElement;
  let select!: HTMLSelectElement;
  let input!: HTMLInputElement;

  const [adding, setAdding] = createSignal(false);
  const [given, setGiven] = createSignal(untrack(() => props.value));
  let latest = given();
  let held = "";
  let telling = false;
  let movesFocus = false;
  let knownWhileAdding = new Set<string>();

  const tell = (value: string) => {
    telling = true;
    try {
      props.onValue(value);
    } finally {
      telling = false;
    }
  };

  const swap = (toAdding: boolean, withFocus: boolean) => {
    movesFocus = withFocus;
    setAdding(toAdding);
  };

  const startAdding = () => {
    held = props.value;
    knownWhileAdding = new Set(props.options);
    swap(true, true);
    tell("");
  };

  const goBack = () => {
    swap(false, true);
    tell(held);
  };

  const choose = () => {
    // By place, not value: the empty choice and the add choice are both "".
    if (select.selectedIndex === select.options.length - 1) return startAdding();
    tell(select.value);
    select.value = props.value;
  };

  // A write inside `onValue` runs this before `tell` returns, so `telling` marks a change as the component's own.
  createComputed(() => {
    const value = props.value;
    const options = [...props.options];
    const callerChanged = !telling && value !== latest;
    const gained = !telling && value !== "" && options.includes(value) && !knownWhileAdding.has(value);
    latest = value;
    for (const option of options) knownWhileAdding.add(option);
    if (callerChanged) setGiven(value);
    if (untrack(adding) && (callerChanged || gained)) swap(false, root.contains(document.activeElement));
  });

  const listed = createMemo(() => [...new Set([...props.options, given(), props.value])].filter(Boolean));

  // The browser moves a select's choice as its options come and go.
  createEffect(() => {
    listed();
    if (!adding()) select.value = props.value;
  });

  createEffect(
    on(
      adding,
      () => {
        if (movesFocus) (adding() ? input : select).focus();
      },
      { defer: true },
    ),
  );

  const control = () => ({
    id,
    class: "app-field__input",
    disabled: props.disabled,
    "aria-invalid": props.error ? ("true" as const) : ("false" as const),
    "aria-describedby": note() ? noteId : undefined,
  });

  return (
    <div ref={root} class={cx("app-field", props.class)}>
      <label class={cx("app-field__label", props.labelHidden && "app-visually-hidden")} for={id}>
        {props.label}
      </label>
      <Show
        when={adding()}
        fallback={
          <select {...control()} ref={select} onChange={choose}>
            <option value="">{props.empty ?? "Not given"}</option>
            <For each={listed()}>{(option) => <option value={option}>{option}</option>}</For>
            <option value="">{props.add ?? "Add a new one…"}</option>
          </select>
        }
      >
        <Row
          wrap
          gap="sm"
          class="app-select-or-add"
          onKeyDown={(e) => {
            if (e.key !== "Escape" || e.defaultPrevented || e.isComposing) return;
            e.preventDefault();
            goBack();
          }}
        >
          <input
            {...control()}
            ref={input}
            type="text"
            maxlength={props.maxlength}
            value={props.value}
            onInput={(e) => tell(e.currentTarget.value)}
          />
          <Button disabled={props.disabled} onClick={goBack}>
            {props.back ?? "Back to the list"}
          </Button>
        </Row>
      </Show>
      <Show when={note()}>
        <small id={noteId} class={cx("app-field__note", props.error && "app-field__note--bad")}>
          {note()}
        </small>
      </Show>
    </div>
  );
}
