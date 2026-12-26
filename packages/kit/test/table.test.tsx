import { expect, test, vi } from "vitest";
import { For, createSignal } from "solid-js";

import { Menu, MenuItem, Table, TableGroup, Td, Th, Tr } from "../src/index";
import { button, mount } from "../src/testing";
import { forcedColours, read, rule } from "./css";

const head = () => (
  <>
    <Th>Name</Th>
    <Th>State</Th>
    <Th unseen>Actions</Th>
  </>
);

const click = (element: Element, init: MouseEventInit = {}) =>
  element.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, ...init }));

test("a plain table keeps its rows in one tbody and pins nothing", () => {
  const root = mount(() => (
    <Table head={head()}>
      <Tr>
        <Td>a</Td>
      </Tr>
      <Tr>
        <Td>b</Td>
      </Tr>
    </Table>
  ));
  const table = root.querySelector("table")!;
  expect(table.className).toBe("app-table");
  expect(table.tBodies).toHaveLength(1);
  expect(table.tBodies[0]!.rows).toHaveLength(2);
});

test("pinFirst and pinLast pin the first and last cell of every row but a group heading, opaque, with an edge, logical", () => {
  const root = mount(() => (
    <Table head={head()} pinFirst pinLast>
      <Tr>
        <Td>a</Td>
      </Tr>
    </Table>
  ));
  expect(root.querySelector("table")!.className).toBe("app-table app-table--pin-first app-table--pin-last");
  const css = read("kit.css");
  const first = ':where(.app-table--pin-first) tr > :first-child:not([scope="rowgroup"])';
  const last = ':where(.app-table--pin-last) tr > :last-child:not([scope="rowgroup"])';
  expect(rule(css, `${first},\n${last}`)).toMatch(/position: sticky;[^}]*background: var\(--app-surface\);/);
  expect(css).toContain(`\n${first} {\n  inset-inline-start: 0;\n}`);
  expect(css).toContain(`\n${last} {\n  inset-inline-end: 0;\n}`);
  expect(rule(css, `${first}::after,\n${last}::after`)).toMatch(/border-inline-start: 1px solid var\(--app-border-strong\);/);
  expect(rule(forcedColours(css), `${first},\n${last}`)).toMatch(/background: Canvas;/);
  expect(rule(forcedColours(css), `${first}::after,\n${last}::after`)).toMatch(/border-color: CanvasText;/);
  expect(css.slice(css.indexOf(first), css.indexOf(".app-table tr:has"))).not.toMatch(/\b(left|right):/);
});

test("a click on a row's blank cell is its link's, keeping the modifier keys a new tab needs", () => {
  const followed = vi.fn((e: MouseEvent) => e.preventDefault());
  const root = mount(() => (
    <Table head={head()}>
      <Tr>
        <Td strong>
          <a href="/hosts/a" data-row-action onClick={followed}>
            a
          </a>
        </Td>
        <Td>online</Td>
        <Td controls />
      </Tr>
    </Table>
  ));
  const cells = root.querySelectorAll("td");
  click(cells[1]!, { metaKey: true });
  expect(followed).toHaveBeenCalledOnce();
  expect(followed.mock.calls[0]![0].metaKey).toBe(true);
  click(root.querySelector("a")!);
  expect(followed, "a click on the link itself is not forwarded again").toHaveBeenCalledTimes(2);
});

test("a click on a row's blank cell presses its button, however the button was rendered", () => {
  const opened = vi.fn();
  const Named = (props: { onOpen: () => void }) => (
    <button type="button" data-row-action onClick={() => props.onOpen()}>
      a
    </button>
  );
  const root = mount(() => (
    <Table head={head()}>
      <Tr>
        <Td>
          <Named onOpen={opened} />
        </Td>
        <Td>online</Td>
      </Tr>
    </Table>
  ));
  click(root.querySelectorAll("td")[1]!);
  expect(opened).toHaveBeenCalledOnce();
});

test("a click on another control in the row, inside its menu, or that ends a text selection is not the row's", () => {
  const opened = vi.fn();
  const restarted = vi.fn();
  const root = mount(() => (
    <Table head={head()}>
      <Tr>
        <Td>
          <button type="button" data-row-action onClick={opened}>
            a
          </button>
        </Td>
        <Td>online</Td>
        <Td controls>
          <Menu aria-label="Actions for a">
            <MenuItem onSelect={restarted}>Restart</MenuItem>
          </Menu>
        </Td>
      </Tr>
    </Table>
  ));
  const panel = root.querySelector<HTMLElement>("[popover]")!;
  panel.showPopover();
  click(button("Restart"));
  expect(restarted).toHaveBeenCalledOnce();
  click(panel);
  click(root.querySelector(".app-menu__trigger")!);
  expect(opened).not.toHaveBeenCalled();

  const state = root.querySelectorAll("td")[1]!;
  getSelection()!.selectAllChildren(state);
  click(state);
  expect(opened, "a selection's last click").not.toHaveBeenCalled();
  getSelection()!.removeAllRanges();
  click(state);
  expect(opened).toHaveBeenCalledOnce();
});

test("only a row with an action is drawn as one, and a row without one ignores a click", () => {
  const root = mount(() => (
    <Table head={head()}>
      <Tr>
        <Td>plain</Td>
      </Tr>
    </Table>
  ));
  click(root.querySelector("td")!);
  const css = read("kit.css");
  expect(rule(css, ".app-table tr:has([data-row-action])")).toMatch(/cursor: pointer;/);
  expect(rule(css, ".app-table tr:has([data-row-action]):hover > *")).toMatch(/background: var\(--app-surface-sunken\);/);
  expect(rule(css, ".app-table [data-row-action]")).toMatch(/border: 0;[^}]*color: inherit;[^}]*font: inherit;/);
});

test("each TableGroup is its own tbody, headed by a rowgroup th spanning every column the head counts", () => {
  const root = mount(() => (
    <Table head={head()}>
      <TableGroup heading="Online">
        <Tr>
          <Td>a</Td>
        </Tr>
      </TableGroup>
      <TableGroup heading="Offline">
        <Tr>
          <Td>b</Td>
        </Tr>
        <Tr>
          <Td>c</Td>
        </Tr>
      </TableGroup>
    </Table>
  ));
  const bodies = [...root.querySelector("table")!.tBodies];
  expect(bodies.map((b) => b.rows.length)).toEqual([2, 3]);
  const heading = bodies[1]!.rows[0]!.cells[0]!;
  expect([heading.tagName, heading.getAttribute("scope"), heading.colSpan, heading.textContent]).toEqual(["TH", "rowgroup", 3, "Offline"]);
  expect(heading.firstElementChild!.className).toBe("app-table__group-heading");
});

test("a group heading spans a head that changes, counting a Th's own colspan", () => {
  const [wide, setWide] = createSignal(false);
  const root = mount(() => (
    <Table
      head={
        <>
          <Th>Name</Th>
          {wide() && <Th>Seen</Th>}
          <th colSpan={2}>Ports</th>
        </>
      }
    >
      <TableGroup heading="Online">
        <Tr>
          <Td>a</Td>
        </Tr>
      </TableGroup>
    </Table>
  ));
  const heading = () => root.querySelector<HTMLTableCellElement>("th[scope=rowgroup]")!;
  expect(heading().colSpan).toBe(3);
  setWide(true);
  expect(heading().colSpan).toBe(4);
});

test("rows beside a group sit in a tbody of their own, in order, and follow the list they come from", () => {
  const [loose, setLoose] = createSignal(["x"]);
  const root = mount(() => (
    <Table head={head()}>
      <For each={loose()}>
        {(name) => (
          <Tr>
            <Td>{name}</Td>
          </Tr>
        )}
      </For>
      <TableGroup heading="Online">
        <Tr>
          <Td>a</Td>
        </Tr>
      </TableGroup>
    </Table>
  ));
  const table = root.querySelector("table")!;
  const shape = () => [...table.tBodies].map((b) => [...b.rows].map((r) => r.textContent));
  expect(shape()).toEqual([["x"], ["Online", "a"]]);
  setLoose(["x", "y"]);
  expect(shape()).toEqual([["x", "y"], ["Online", "a"]]);
  expect([...table.children].map((c) => c.tagName)).toEqual(["THEAD", "TBODY", "TBODY"]);
});

test("a group heading is a sunken band whose words stay in view on a sideways scroll", () => {
  const css = read("kit.css");
  expect(rule(css, ".app-table__group-heading")).toMatch(/position: sticky;[^}]*inset-inline-start: /);
  expect(rule(css, ".app-table__group")).toMatch(/background: var\(--app-surface-sunken\);/);
});

test("the table's optional props take a value that may be undefined", () => {
  const maybe = <T,>(): T | undefined => undefined;
  const root = mount(() => (
    <Table head={<Th right={maybe()} unseen={maybe()} />} pinFirst={maybe()} pinLast={maybe()}>
      <Tr dim={maybe()}>
        <Td right={maybe()} muted={maybe()} strong={maybe()} numeric={maybe()} controls={maybe()} />
      </Tr>
    </Table>
  ));
  expect(root.querySelector("table")!.className).toBe("app-table");
  expect(root.querySelector("tr:not(thead tr)")!.className).toBe("");
  expect(root.querySelector("td")!.className).toBe("");
});
