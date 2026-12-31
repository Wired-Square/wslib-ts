import type { JSX } from "solid-js";

import { Badge } from "./Badge";
import { createFlash } from "./flash";
import { useIcons } from "./icons";
import type { Tone } from "./Notice";

export interface CopyButtonProps {
  value: string;
  /** Default `navigator.clipboard.writeText`. */
  write?: ((text: string) => Promise<void>) | undefined;
  /** What the button shows beside the glyph: the value itself, or words like "Copy". */
  children: JSX.Element;
  /** Shown as a badge of this tone, such as a URL beside its verdict. */
  tone?: Tone | undefined;
}

/** Copies `value`, then says "Copied" in place of the glyph and in a status region for two seconds once the write has landed. */
export function CopyButton(props: CopyButtonProps) {
  const icons = useIcons();
  const [copied, flashAfter] = createFlash();

  const copy = async () => {
    const write = props.write ?? ((text: string) => navigator.clipboard.writeText(text));
    try {
      await flashAfter(write(props.value));
    } catch {}
  };

  const button = (
    <button type="button" class="app-copy" onClick={() => void copy()}>
      <span class="app-copy__value">{props.children}</span>
      <span class="app-copy__glyph" aria-hidden="true">
        {copied() ? "Copied" : icons.copy()}
      </span>
    </button>
  );

  return (
    <>
      {props.tone ? <Badge tone={props.tone}>{button}</Badge> : button}
      <span role="status" class="app-visually-hidden">
        {copied() ? "Copied" : ""}
      </span>
    </>
  );
}
