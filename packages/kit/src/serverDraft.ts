import { createMemo, createSignal, untrack } from "solid-js";
import type { Accessor, Setter } from "solid-js";
import { unchanged } from "@wired-square/kit/core";

export interface ServerDraftOptions<T> {
  /** Whether two values say different things; the opposite of `unchanged` by default. */
  differs?: ((a: T, b: T) => boolean) | undefined;
  /** For an object: each field not being edited follows the server while another is. */
  perField?: ([T] extends [readonly unknown[]] ? false : [T] extends [object] ? boolean : false) | undefined;
}

/** The draft, its setter, whether it differs from the server's value, and a reset to that value. */
export type ServerDraft<T> = readonly [draft: Accessor<T>, setDraft: Setter<T>, dirty: Accessor<boolean>, reset: () => void];

/** An editable copy of a value the server owns: it follows `saved` until it is edited, then keeps the edit until a reset. */
export function createServerDraft<T>(saved: Accessor<T>, options: ServerDraftOptions<T> = {}): ServerDraft<T> {
  const differs = options.differs ?? ((a: T, b: T) => !unchanged(a, b));

  const keepEdited = (draft: T, offered: T, arrived: T): T =>
    differs(draft, offered) && differs(draft, arrived) ? draft : arrived;

  // Each field is put back into the draft whole, so `differs` still sees the fields it reads together.
  const keepEditedFields = (draft: T, offered: T, arrived: T): T => {
    const next = { ...arrived };
    for (const key of Object.keys(Object.assign({}, arrived, draft)) as (keyof T)[]) {
      const edited = [offered, arrived].every((held) => differs(draft, { ...draft, [key]: held[key] }));
      if (edited) next[key] = draft[key];
    }
    return next;
  };

  const settle = options.perField ? keepEditedFields : keepEdited;

  const server = createMemo(saved, undefined, { equals: (a, b) => !differs(a, b) });

  // A memo rather than an effect that writes the draft, so nothing sees the new value beside the old draft.
  const offer = createMemo<{ value: T; draft: Accessor<T>; setDraft: Setter<T> }>((last) => {
    const value = server();
    const [draft, setDraft] = createSignal(last ? settle(untrack(last.draft), last.value, value) : value);
    return { value, draft, setDraft };
  });

  const draft = createMemo(() => offer().draft());
  const setDraft = ((next: Parameters<Setter<T>>[0]) => untrack(offer).setDraft(next)) as Setter<T>;
  const dirty = createMemo(() => differs(draft(), offer().value));
  const reset = () => void setDraft(() => untrack(offer).value);

  return [draft, setDraft, dirty, reset];
}
