import { For, Show, createComputed, createEffect, createMemo, createSignal, createUniqueId, on, onCleanup, untrack } from "solid-js";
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
  /**
   * The values already in use. The text box closes when they gain the typed one, or when its form is submitted, or with
   * no form a click lands elsewhere, while it is blank or holds one of them.
   */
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

const sameMembers = (a: Set<string>, b: Set<string>) => a.size === b.size && [...a].every((member) => b.has(member));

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
  let inUse = new Set(untrack(() => props.options));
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

  const close = () => swap(false, root.contains(document.activeElement));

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
    const options = new Set(props.options);
    const callerChanged = !telling && value !== latest;
    const gained = !telling && value !== "" && options.has(value) && !knownWhileAdding.has(value);
    const optionsChanged = !telling && !sameMembers(options, inUse);
    const staysOpen = untrack(adding) && !callerChanged && !gained;
    latest = value;
    inUse = options;
    for (const option of options) knownWhileAdding.add(option);
    if (callerChanged || optionsChanged) setGiven(staysOpen ? held : value);
    if (untrack(adding) && !staysOpen) close();
  });

  // Saving a value already in use, or none, may change neither `value` nor `options`.
  createEffect(() => {
    if (!adding()) return;
    const form = input.form;
    const closeIfNothingNew = () => {
      if (props.value === "" || props.options.includes(props.value)) close();
    };
    if (form) {
      form.addEventListener("submit", closeIfNothingNew);
      onCleanup(() => form.removeEventListener("submit", closeIfNothingNew));
      return;
    }
    const onClick = (e: MouseEvent) => {
      // A text selection dragged out of the box ends in a click outside it, with focus still inside.
      if (!e.composedPath().includes(root) && !root.contains(document.activeElement)) closeIfNothingNew();
    };
    // Not on blur: closing before the mouse is up could move the button being pressed.
    document.addEventListener("click", onClick, true);
    onCleanup(() => document.removeEventListener("click", onClick, true));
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
