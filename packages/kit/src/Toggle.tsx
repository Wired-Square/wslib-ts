export interface ToggleProps {
  /** Its `aria-label` only; any visible text beside it is the app's. */
  label: string;
  checked: boolean;
  onChange: (on: boolean) => void;
  disabled?: boolean | undefined;
}

export function Toggle(props: ToggleProps) {
  return (
    <input
      type="checkbox"
      role="switch"
      class="app-switch"
      aria-label={props.label}
      checked={props.checked}
      disabled={props.disabled}
      onChange={(e) => props.onChange(e.currentTarget.checked)}
    />
  );
}
