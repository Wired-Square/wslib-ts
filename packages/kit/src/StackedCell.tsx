import { Text } from "./Text";

export interface StackedCellProps {
  over: string;
  under: string;
  /** The line the eye lands on: `under`, a value below its heading, by default; `over` for a name with a note below. */
  lead?: "over" | "under" | undefined;
}

/** Two short lines in one table cell, each cut short where it runs out of room and whole in the tooltip. */
export function StackedCell(props: StackedCellProps) {
  const ledOver = () => props.lead === "over";
  return (
    <span class="app-stacked-cell" data-lead={props.lead ?? "under"} title={`${props.over} · ${props.under}`}>
      <Text size={ledOver() ? undefined : "xs"} tone={ledOver() ? undefined : "subtle"} weight={ledOver() ? "medium" : undefined} truncate>
        {props.over}
      </Text>
      <Text size="xs" tone={ledOver() ? "subtle" : undefined} truncate>
        {props.under}
      </Text>
    </span>
  );
}
