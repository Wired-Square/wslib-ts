import { Show } from "solid-js";
import { cx } from "@wired-square/kit/core";

export interface BatteryGaugeProps {
  /** What the battery is, such as "House battery". */
  label: string;
  /** Percent full, held to 0 to 100. Absent while it is not known. */
  level?: number | undefined;
  /** Absent while the battery is idle. */
  flow?: "charging" | "discharging" | undefined;
  /** Any CSS colour for the fill. Default `var(--app-accent)`. */
  colour?: string | undefined;
  class?: string | undefined;
}

const FULL = 48;
const FLOOR = 57;

const MARKS = {
  charging: "M20.5 20.5l-8.75 15h6.25l-2.5 10 8.75-15h-6.25z",
  discharging: "M15.5 21.75h5v12.5h3.75l-6.25 10-6.25-10h3.75z",
};

/** An upright battery filled to its level, with a mark for the way it is flowing, read as one phrase. */
export function BatteryGauge(props: BatteryGaugeProps) {
  const level = () => (Number.isFinite(props.level) ? Math.min(100, Math.max(0, props.level!)) : undefined);
  const height = () => (FULL * (level() ?? 0)) / 100;
  const reading = () => {
    const known = level();
    return known === undefined ? "unknown" : `${Math.round(known)}%`;
  };

  return (
    <svg
      class={cx("app-battery-gauge", level() === undefined && "app-battery-gauge--unknown", props.class)}
      viewBox="0 0 36 64"
      role="img"
      aria-label={`${props.label}: ${[reading(), props.flow].filter(Boolean).join(", ")}`}
    >
      <rect class="app-battery-gauge__cap" x="13" y="2" width="10" height="4" rx="1.5" />
      <rect class="app-battery-gauge__outline" x="4" y="6" width="28" height="54" rx="5" pathLength="160" />
      <Show when={height()}>
        <rect
          class="app-battery-gauge__fill"
          style={{ "--battery-gauge-fill": props.colour }}
          x="7"
          y={FLOOR - height()}
          width="22"
          height={height()}
          rx={Math.min(3, height() / 2)}
        />
      </Show>
      <Show when={props.flow}>{(flow) => <path class="app-battery-gauge__mark" d={MARKS[flow()]} />}</Show>
    </svg>
  );
}
