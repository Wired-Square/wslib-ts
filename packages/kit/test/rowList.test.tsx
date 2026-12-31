import { expect, test } from "vitest";

import { Button, Field, RowList, createRowList } from "../src/index";
import { button, mount, text } from "../src/testing";
import { read } from "./css";

interface Named {
  name: string;
}

function Editor(props: { saved: Named[] }) {
  const list = createRowList(() => props.saved);
  return (
    <>
      <RowList
        rows={list.rows()}
        empty={<p>Nothing yet</p>}
        rowLabel={(row) => row.name || "New row"}
        columns={[
          {
            heading: "Name",
            cell: (row, index) => (
              <Field label="Name" labelHidden value={row().name} onValue={(name) => list.patch(index, { name })} />
            ),
          },
          { track: "auto", cell: (_, index) => <Button onClick={() => list.remove(index)}>Remove</Button> },
        ]}
      />
      <Button onClick={() => list.add({ name: "" })}>Add</Button>
    </>
  );
}

const inputs = (root: HTMLElement) => [...root.querySelectorAll("input")];
const names = (root: HTMLElement) => [...root.querySelectorAll('[role="group"]')].map((group) => group.getAttribute("aria-label"));

test("typing in a row keeps its input, and the focus in it", () => {
  const root = mount(() => <Editor saved={[{ name: "Front" }, { name: "Back" }]} />);
  const before = inputs(root);
  before[0]!.focus();
  before[0]!.value = "Front 2";
  before[0]!.dispatchEvent(new Event("input", { bubbles: true }));
  expect(inputs(root)).toEqual(before);
  expect(inputs(root)[0]).toBe(before[0]);
  expect(document.activeElement).toBe(before[0]);
  expect(names(root)).toEqual(["Front 2", "Name", "Back", "Name"]);
});

test("rows come and go by position, with the empty words in place of a list of none", () => {
  const root = mount(() => <Editor saved={[{ name: "Front" }]} />);
  button("Add").click();
  expect(inputs(root)).toHaveLength(2);
  button("Remove").click();
  expect(inputs(root).map(({ value }) => value)).toEqual([""]);
  button("Remove").click();
  expect(text()).toContain("Nothing yet");
  expect(root.querySelector(".app-row-list")).toBeNull();
});

test("the headings and every row share the columns' tracks, an equal share unless one says otherwise", () => {
  const root = mount(() => <Editor saved={[{ name: "Front" }, { name: "Back" }]} />);
  const grid = root.querySelector<HTMLElement>(".app-row-list__grid")!;
  expect(grid.style.getPropertyValue("--row-list-tracks")).toBe("minmax(0, 1fr) auto");
  expect([...grid.children].map((child) => child.className)).toEqual(["app-row-list__head", "app-row-list__row", "app-row-list__row"]);
  expect(grid.children[0]!.children).toHaveLength(2);
  expect(read("kit.css")).toMatch(/@container \(min-width: 40rem\) \{\n {2}\.app-row-list__grid \{\n {4}grid-template-columns: var\(--row-list-tracks\);/);
});

test("gap widens the space between the columns, and is the stylesheet's unless given", () => {
  const columnGap = (gap?: "lg") =>
    mount(() => <RowList rows={[1]} columns={[{ cell: () => "one" }]} empty="none" gap={gap} />)
      .querySelector<HTMLElement>(".app-row-list__grid")!.style.columnGap;
  expect([columnGap(), columnGap("lg")]).toEqual(["", "var(--app-space-lg)"]);
});

test("a heading is read once per cell, by the cell's group and not by its drawn copies", () => {
  const root = mount(() => <Editor saved={[{ name: "Front" }]} />);
  expect(names(root)).toEqual(["Front", "Name"]);
  const drawn = [...root.querySelectorAll(".app-text--caps")].filter((heading) => heading.textContent === "Name");
  expect(drawn).toHaveLength(2);
  for (const heading of drawn) expect(heading.closest('[aria-hidden="true"]')).not.toBeNull();
});
