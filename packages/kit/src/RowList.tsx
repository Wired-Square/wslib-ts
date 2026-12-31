import { For, Index, Show } from "solid-js";
import type { Accessor, JSX } from "solid-js";
import { cx } from "@wired-square/kit/core";

import { Stack } from "./Layout";
import type { Space } from "./Layout";
import { Text } from "./Text";

export interface RowColumn<T> {
  /** Leave it out for a column of controls that name themselves, such as Remove. */
  heading?: string | undefined;
  /** The column's CSS grid track, such as `auto`; an equal share of the width by default. */
  track?: string | undefined;
  cell: (row: Accessor<T>, index: number) => JSX.Element;
}

export interface RowListProps<T> {
  rows: T[];
  columns: RowColumn<T>[];
  /** Shown in place of the list while it has no rows. */
  empty: JSX.Element;
  /** Names each row for a screen reader. */
  rowLabel?: ((row: T) => string) | undefined;
  /** Between the columns; `sm` by default. */
  gap?: Space | undefined;
  class?: string | undefined;
}

/** Editable rows under one line of column headings; in a narrow container each cell sits under its own heading instead. */
export function RowList<T>(props: RowListProps<T>) {
  const tracks = () => props.columns.map(({ track }) => track ?? "minmax(0, 1fr)").join(" ");
  return (
    <Show when={props.rows.length > 0} fallback={props.empty}>
      <div class={cx("app-row-list", props.class)}>
        <div class="app-row-list__grid" style={{ "--row-list-tracks": tracks(), "column-gap": props.gap && `var(--app-space-${props.gap})` }}>
          <div class="app-row-list__head" aria-hidden="true">
            <For each={props.columns}>
              {(column) => (
                <Text size="xs" tone="muted" caps>
                  {column.heading}
                </Text>
              )}
            </For>
          </div>
          {/* By position: a patched row is a new object, and keying on it would drop the focus at each keystroke. */}
          <Index each={props.rows}>
            {(row, index) => (
              <div class="app-row-list__row" role={props.rowLabel && "group"} aria-label={props.rowLabel?.(row())}>
                <For each={props.columns}>
                  {(column) => (
                    <Show when={column.heading} fallback={column.cell(row, index)}>
                      <Stack gap="sm" role="group" aria-label={column.heading}>
                        <Text class="app-row-list__caption" size="xs" tone="muted" caps aria-hidden="true">
                          {column.heading}
                        </Text>
                        {column.cell(row, index)}
                      </Stack>
                    </Show>
                  )}
                </For>
              </div>
            )}
          </Index>
        </div>
      </div>
    </Show>
  );
}
