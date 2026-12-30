import { Show, createEffect, createSignal, onCleanup } from "solid-js";
import type { JSX } from "solid-js";

import { Confirm } from "./Confirm";

/** What `@solidjs/router` tells a `useBeforeLeave` listener, as far as `LeaveGuard` reads it. */
export interface LeaveEvent {
  from: { pathname: string };
  /** A path, or a number of steps for Back and Forward. */
  to: string | number;
  options?: { replace?: boolean | undefined } | undefined;
  readonly defaultPrevented: boolean;
  preventDefault: () => void;
  retry: (force?: boolean) => void;
}

export interface LeaveGuardProps {
  /** Whether there is anything to lose. */
  when: boolean;
  /** The router's own `useBeforeLeave`, called once as the guard is set up. */
  useBeforeLeave: (listener: (event: LeaveEvent) => void) => void;
  /** Whether what would be lost is still there at another path. */
  keptAt?: ((path: string) => boolean) | undefined;
  /** Default "Leave without saving?". */
  title?: string | undefined;
  /** Default "Discard and leave". */
  verb?: string | undefined;
  /** What is lost. */
  children: JSX.Element;
}

/**
 * Asks before the page is left, closed or reloaded while `when` holds. A navigation that replaces the page, as after a
 * delete or a sign-out, is not the person leaving it, and is not asked about.
 */
export function LeaveGuard(props: LeaveGuardProps) {
  const [leave, setLeave] = createSignal<() => void>();

  props.useBeforeLeave((event) => {
    if (!props.when || event.defaultPrevented || event.options?.replace) return;
    // On Back and Forward the browser is already at the new address.
    const path = typeof event.to === "number" ? location.pathname : new URL(event.to, location.origin).pathname;
    if (path === event.from.pathname || props.keptAt?.(path)) return;
    event.preventDefault();
    setLeave(() => () => event.retry(true));
  });

  createEffect(() => {
    if (!props.when) return;
    const ask = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", ask);
    onCleanup(() => window.removeEventListener("beforeunload", ask));
  });

  return (
    <Show when={leave()}>
      {(go) => (
        <Confirm
          title={props.title ?? "Leave without saving?"}
          verb={props.verb ?? "Discard and leave"}
          act={go()}
          onClose={() => setLeave(undefined)}
        >
          {props.children}
        </Confirm>
      )}
    </Show>
  );
}
