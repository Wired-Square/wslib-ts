import { Show } from "solid-js";

export interface ToggleProps {
  /** Its `aria-label` only, unless `labelShown`. */
  label: string;
  /** Draws the label beside the switch, where a click on it turns the switch too. */
  labelShown?: boolean | undefined;
  checked: boolean;
  onChange: (on: boolean) => void;
  disabled?: boolean | undefined;
}

export function Toggle(props: ToggleProps) {
  const control = () => (
    <input
      type="checkbox"
      role="switch"
      class="app-switch"
      aria-label={props.labelShown ? undefined : props.label}
      checked={props.checked}
      disabled={props.disabled}
      onChange={(e) => props.onChange(e.currentTarget.checked)}
    />
  );
  return (
    <Show when={props.labelShown} fallback={control()}>
      <label class="app-toggle">
        {control()}
        <span>{props.label}</span>
      </label>
    </Show>
  );
}
