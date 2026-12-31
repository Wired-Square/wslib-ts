import type { Accessor } from "solid-js";
import { canonicalText } from "@wired-square/kit/core";

import { createServerDraft } from "./serverDraft";

export interface RowListOptions<T> {
  /** What of a row is compared; the whole row by default. */
  comparable?: ((row: T) => unknown) | undefined;
  /** Puts a row right after it is added or patched, such as clearing a field its new kind does not have. */
  normalise?: ((row: T) => T) | undefined;
}

export interface EditableRows<T> {
  rows: Accessor<T[]>;
  dirty: Accessor<boolean>;
  /** Every row once any has changed, for a save that leaves the list out until then. */
  changes: () => T[] | undefined;
  reset: () => void;
  patch: (index: number, changes: Partial<T>) => void;
  add: (row: T) => void;
  remove: (index: number) => void;
}

/** A `createServerDraft` over a list whose order means nothing, with the edits a row editor makes. */
export function createRowList<T extends object>(saved: Accessor<T[]>, options: RowListOptions<T> = {}): EditableRows<T> {
  const { comparable = (row: T) => row, normalise = (row: T) => row } = options;
  const content = (rows: T[]) => canonicalText(rows.map((row) => canonicalText(comparable(row))).sort());
  const [rows, setRows, dirty, reset] = createServerDraft(saved, { differs: (a, b) => content(a) !== content(b) });
  return {
    rows,
    dirty,
    changes: () => (dirty() ? rows() : undefined),
    reset,
    patch: (index, changes) => void setRows((rows) => rows.map((row, i) => (i === index ? normalise({ ...row, ...changes }) : row))),
    add: (row) => void setRows((rows) => [...rows, normalise(row)]),
    remove: (index) => void setRows((rows) => rows.filter((_, i) => i !== index)),
  };
}
