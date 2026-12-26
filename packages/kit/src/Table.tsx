import { For, Show, children, createContext, createMemo, useContext } from "solid-js";
import type { JSX } from "solid-js";
import { cx } from "@wired-square/kit/core";

const Columns = createContext<() => number>(() => 1);

// Known by identity, not by element class, so the table renders under any Solid renderer.
const groups = new WeakSet<object>();
const isGroup = (node: unknown) => typeof node === "object" && node !== null && groups.has(node);

const spanOf = (cell: unknown) => (typeof cell === "object" && cell ? ((cell as { colSpan?: number }).colSpan ?? 1) : 0);

const INTERACTIVE = "a, button, input, select, textarea, label, summary, [tabindex], [contenteditable], [popover]";

const forwardToRowAction = (e: MouseEvent) => {
  if (!(e.target instanceof Element) || getSelection()?.toString()) return;
  const row = e.target.closest("tr");
  const action = row?.querySelector<HTMLElement>("[data-row-action]");
  const hit = e.target.closest(INTERACTIVE);
  if (!action || (hit && row!.contains(hit))) return;
  // Not `click()`, which drops the modifier keys that open a link in a new tab.
  const { ctrlKey, metaKey, shiftKey, altKey } = e;
  action.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, ctrlKey, metaKey, shiftKey, altKey }));
};

export interface TableProps {
  head: JSX.Element;
  /** `Tr`s, or `TableGroup`s; rows beside a group sit in a `<tbody>` of their own. */
  children: JSX.Element;
  /** The first column stays in view as the table scrolls sideways. */
  pinFirst?: boolean | undefined;
  /** The last column stays in view as the table scrolls sideways. */
  pinLast?: boolean | undefined;
}

/**
 * A list table that scrolls inside its wrapper rather than widening the page.
 * A row whose cell holds an `<a>` or `<button>` marked `data-row-action` is
 * that element's: a click elsewhere on the row is forwarded to it.
 */
export function Table(props: TableProps) {
  const head = children(() => props.head);
  const columns = () => head.toArray().reduce<number>((n, cell) => n + spanOf(cell), 0);
  return (
    <div class="app-table-scroll">
      <table
        class={cx("app-table", props.pinFirst && "app-table--pin-first", props.pinLast && "app-table--pin-last")}
        onClick={forwardToRowAction}
      >
        <thead>
          <tr>{head()}</tr>
        </thead>
        <Columns.Provider value={columns}>
          <Body>{props.children}</Body>
        </Columns.Provider>
      </table>
    </div>
  );
}

// Resolved under the provider, so a TableGroup finds the column count.
function Body(props: { children: JSX.Element }) {
  const body = children(() => props.children);
  const sections = createMemo(() => {
    const out: JSX.Element[] = [];
    for (const node of body.toArray()) {
      const last = out.at(-1);
      if (isGroup(node)) out.push(node);
      else if (Array.isArray(last)) last.push(node);
      else out.push([node]);
    }
    return out;
  });
  // One lasting tbody while there is no group, so a changing list never moves its rows between tbodies.
  return (
    <Show when={sections().some(isGroup)} fallback={<tbody>{body()}</tbody>}>
      <For each={sections()}>{(s) => (Array.isArray(s) ? <tbody>{s}</tbody> : s)}</For>
    </Show>
  );
}

export interface TableGroupProps {
  /** Spans every column and names the rows under it, as a `<th scope="rowgroup">`. */
  heading: JSX.Element;
  children: JSX.Element;
}

/** A run of rows under a heading, its own `<tbody>`. */
export function TableGroup(props: TableGroupProps) {
  const columns = useContext(Columns);
  const group = (
    <tbody>
      <tr>
        <th scope="rowgroup" colSpan={columns()} class="app-table__group">
          <span class="app-table__group-heading">{props.heading}</span>
        </th>
      </tr>
      {props.children}
    </tbody>
  );
  groups.add(group as object);
  return group;
}

export interface TrProps {
  /** Still true, but already dealt with. */
  dim?: boolean | undefined;
  children: JSX.Element;
}

export function Tr(props: TrProps) {
  return <tr class={props.dim ? "app-table__dim" : undefined}>{props.children}</tr>;
}

export interface ThProps {
  right?: boolean | undefined;
  /** Read aloud and not shown, for a column of controls. */
  unseen?: boolean | undefined;
  children?: JSX.Element;
}

export function Th(props: ThProps) {
  return (
    <th scope="col" class={props.right ? "app-table__right" : undefined}>
      <Show when={props.unseen} fallback={props.children}>
        <span class="app-visually-hidden">{props.children}</span>
      </Show>
    </th>
  );
}

export interface TdProps {
  right?: boolean | undefined;
  muted?: boolean | undefined;
  /** The column the row is identified by. */
  strong?: boolean | undefined;
  /** Tabular figures on one line. */
  numeric?: boolean | undefined;
  /** The row's controls, hung off the right edge. */
  controls?: boolean | undefined;
  children?: JSX.Element;
}

export function Td(props: TdProps) {
  return (
    <td
      class={cx(
        props.right && "app-table__right",
        props.muted && "app-table__muted",
        props.strong && "app-table__strong",
        props.numeric && "app-table__numeric",
        props.controls && "app-table__actions",
      )}
    >
      {props.children}
    </td>
  );
}
