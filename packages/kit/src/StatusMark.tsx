import { cx } from "@wired-square/kit/core";

import { useIcons } from "./icons";
import type { Tone } from "./Notice";

export interface StatusMarkProps {
  tone: Tone;
  /** What the mark says, read in its place; the glyph alone is not text. */
  label: string;
}

/** A tone's glyph in the tone's colour, one outline for every tone and a different mark inside each. */
export function StatusMark(props: StatusMarkProps) {
  const icons = useIcons();
  return (
    <span
      class={cx("app-status-mark", props.tone !== "neutral" && `app-status-mark--${props.tone}`)}
      role="img"
      aria-label={props.label}
    >
      {icons[props.tone]()}
    </span>
  );
}
