import { Show, createRenderEffect, createSignal } from "solid-js";
import { maskPartial } from "@wired-square/kit/core";

import { IconButton } from "./Button";
import { useIcons } from "./icons";
import { Row } from "./Layout";
import { Text } from "./Text";

export interface MaskedValueProps {
  value: string;
  /** What it is, such as "card key", for a screen reader and the reveal button's name. */
  label: string;
  /** Characters left visible at each end, so entries can be told apart; none by default. */
  edges?: number | undefined;
  /** Offers a button that shows the value while it is held. */
  canReveal?: boolean | undefined;
}

const holds = (e: KeyboardEvent) => e.key === " " || e.key === "Enter";

/** A sensitive value behind a mask that does not give its length away, shown only while its button is held. */
export function MaskedValue(props: MaskedValueProps) {
  const icons = useIcons();
  const [held, setHeld] = createSignal(false);
  // A button taken away while held never hears its release.
  createRenderEffect(() => props.canReveal || setHeld(false));

  const mask = () => maskPartial(props.value, props.edges ?? 0);
  const width = () => (props.canReveal ? Math.max(props.value.length, mask().length) : mask().length);
  const spoken = () => `${props.label} (masked) ${mask().replace(/•+/, "…")}`.replace(/ …$/, "");
  const release = () => setHeld(false);

  return (
    <Row as="span" gap="xs" inline class="app-masked">
      <Text
        mono
        truncate
        style={{ width: `${width()}ch` }}
        role={held() ? undefined : "img"}
        aria-label={held() ? undefined : spoken()}
      >
        {held() ? props.value : mask()}
      </Text>
      <Show when={props.canReveal}>
        <IconButton
          label={`Hold to reveal ${props.label}`}
          size="compact"
          class="app-masked__reveal"
          aria-pressed={held()}
          onPointerDown={(e) => {
            setHeld(true);
            // Refused for a pointer that has already gone; the hold then ends on release or blur alone.
            try {
              e.currentTarget.setPointerCapture(e.pointerId);
            } catch {}
          }}
          onPointerUp={release}
          onPointerCancel={release}
          onLostPointerCapture={release}
          onBlur={release}
          onContextMenu={(e) => e.preventDefault()}
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => {
            if (!holds(e)) return;
            e.preventDefault();
            e.stopPropagation();
            setHeld(true);
          }}
          onKeyUp={(e) => holds(e) && release()}
        >
          {held() ? icons.revealed() : icons.masked()}
        </IconButton>
      </Show>
    </Row>
  );
}
