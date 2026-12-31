import { For, createEffect, createSignal, onCleanup, onMount } from "solid-js";
import { cx } from "@wired-square/kit/core";

import { IconButton } from "./Button";
import { useIcons } from "./icons";
import type { Tone } from "./Notice";

interface Raised {
  id: number;
  tone: Tone;
  sentence: string;
}

const [raised, setRaised] = createSignal<readonly Raised[]>([]);
const kept = new Set<number>();
let lastId = 0;
let raise: (() => void) | undefined;

const dismiss = (id: number) => setRaised((all) => all.filter((t) => t.id !== id));
const clear = () => {
  setRaised((all) => all.filter((t) => kept.has(t.id)));
  kept.clear();
};

const toned = (tone: Tone) => (sentence: string, { keep }: { keep?: boolean | undefined } = {}) => {
  if (!raise) return;
  const id = ++lastId;
  if (keep) kept.add(id);
  setRaised((all) => [...all, { id, tone, sentence }]);
  if (tone === "good" || tone === "neutral") setTimeout(() => dismiss(id), 5_000);
  raise();
};

/** A sentence shown by `<Toasts />`: `good` and `neutral` leave after 5 s, `warn` and `bad` stay until dismissed. `clear` takes down every one but those raised with `keep`, which fall to the `clear` after. */
export const toast = { good: toned("good"), warn: toned("warn"), bad: toned("bad"), neutral: toned("neutral"), clear };

/**
 * Where `toast` shows, mounted once at the app's root; while it is unmounted a
 * toast is dropped. It sits at the end of `<body>`, or in the topmost open
 * dialog, since a modal dialog makes everything outside it inert.
 */
export function Toasts() {
  const icons = useIcons();
  let panel!: HTMLDivElement;
  let opened: HTMLDialogElement[] = [];

  // Stays rendered while the panel hides, so the live region is in the accessibility tree before a toast arrives.
  const region = (
    <div class="app-toasts" role="status" aria-atomic="false">
      <div ref={panel} popover="manual" class="app-toasts__panel">
        <For each={raised()}>
          {(t) => (
            <div class={`app-toast app-toast--${t.tone}`}>
              <span class={cx("app-status-mark", t.tone !== "neutral" && `app-status-mark--${t.tone}`)} aria-hidden="true">
                {icons[t.tone]()}
              </span>
              <span class="app-toast__sentence">{t.sentence}</span>
              <IconButton label="Dismiss" size="compact" onClick={() => dismiss(t.id)}>
                {icons.clear()}
              </IconButton>
            </div>
          )}
        </For>
      </div>
    </div>
  ) as HTMLDivElement;

  // Hidden then shown, so it is topmost in the top layer; moving it hides it too.
  const toTop = () => {
    opened = opened.filter((d) => d.open && d.isConnected);
    const into = opened.at(-1) ?? document.body;
    if (region.parentNode !== into) into.append(region);
    panel.togglePopover(false);
    if (raised().length) panel.togglePopover(true);
  };

  onMount(() => {
    raise = toTop;
    toTop();
    const observer = new MutationObserver((records) => {
      const dialogs = records.map((r) => r.target).filter((t) => t instanceof HTMLDialogElement);
      if (!dialogs.length) return;
      opened = [...opened.filter((d) => !dialogs.includes(d)), ...dialogs.filter((d) => d.open)];
      toTop();
    });
    observer.observe(document.body, { subtree: true, attributeFilter: ["open"] });
    onCleanup(() => {
      observer.disconnect();
      raise = undefined;
      region.remove();
      kept.clear();
      clear();
    });
  });

  createEffect(() => raised().length || panel.togglePopover(false));

  return null;
}
