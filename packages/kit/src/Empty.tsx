import { Show, children } from "solid-js";
import type { JSX } from "solid-js";

import { useIcons } from "./icons";

export interface NothingYetProps {
  /** "No keys yet". */
  label: string;
  note?: string | undefined;
  /** Under the note, such as a button that adds the first one. */
  action?: JSX.Element;
}

export function NothingYet(props: NothingYetProps) {
  const icons = useIcons();
  const action = children(() => props.action);
  return (
    <div class="app-nothing-yet">
      {icons.empty()}
      <p class="app-nothing-yet__label">{props.label}</p>
      <Show when={props.note}>{(note) => <p class="app-nothing-yet__note">{note()}</p>}</Show>
      <Show when={action()}>
        <div class="app-nothing-yet__action">{action()}</div>
      </Show>
    </div>
  );
}
