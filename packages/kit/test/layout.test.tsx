import { expect, test } from "vitest";

import { Grid, GridSpan, Row, Stack, Text } from "../src/index";
import { mount } from "../src/testing";
import { read, rule, wearKitCss } from "./css";

const steps = (prefix: string) => [...read("theme.css").matchAll(new RegExp(`\\n {2}--app-${prefix}-([a-z0-9]+):`, "g"))].map(([, step]) => step!);

const data = (element: Element) =>
  Object.fromEntries([...element.attributes].filter(({ name }) => name.startsWith("data-")).map(({ name, value }) => [name, value]));

test("Stack, Row, Grid and GridSpan draw their class on the element asked for, keeping the caller's class and attributes", () => {
  const root = mount(() => (
    <Stack as="section" gap="lg" class="mine" aria-label="Settings">
      <Row gap="sm" align="baseline" justify="between" wrap inline id="row" />
      <Grid as="ul" columns={3} gap="md">
        <GridSpan as="li" class="wide" />
      </Grid>
      <Row />
    </Stack>
  ));
  const stack = root.querySelector("section")!;
  expect([stack.className, stack.getAttribute("aria-label"), data(stack)]).toEqual(["app-stack mine", "Settings", { "data-gap": "lg" }]);
  const [row, grid, bare] = [...stack.children];
  expect([row!.tagName, row!.id, row!.className]).toEqual(["DIV", "row", "app-row app-row--wrap app-row--inline"]);
  expect(data(row!)).toEqual({ "data-gap": "sm", "data-align": "baseline", "data-justify": "between" });
  expect([grid!.tagName, grid!.className, data(grid!)]).toEqual(["UL", "app-grid", { "data-gap": "md", "data-columns": "3" }]);
  expect([grid!.firstElementChild!.tagName, grid!.firstElementChild!.className]).toEqual(["LI", "app-grid__span wide"]);
  expect([bare!.className, data(bare!)], "a Row given nothing centres its children and sets no attribute").toEqual(["app-row", {}]);
});

test("Text is a span in the line's own size and colour unless asked, and draws each modifier it is given", () => {
  const root = mount(() => (
    <>
      <Text>plain</Text>
      <Text as="p" size="sm" tone="muted" weight="medium" mono caps truncate numeric class="mine" title="12 items">
        12
      </Text>
    </>
  ));
  const [plain, styled] = [...root.children];
  expect([plain!.tagName, plain!.className, data(plain!)]).toEqual(["SPAN", "app-text", {}]);
  expect([styled!.tagName, styled!.className, styled!.getAttribute("title")]).toEqual([
    "P",
    "app-text app-text--mono app-text--caps app-text--truncate numeric mine",
    "12 items",
  ]);
  expect(data(styled!)).toEqual({ "data-size": "sm", "data-tone": "muted", "data-weight": "medium" });
});

test("each space step is a gap for Stack, Row and Grid, and each type step sets its size with its own line height", () => {
  const css = read("kit.css");
  expect(steps("space")).toEqual(["xs", "sm", "md", "lg", "xl"]);
  for (const step of steps("space")) {
    expect(rule(css, `:is(.app-stack, .app-row, .app-grid)[data-gap="${step}"]`)).toMatch(`gap: var(--app-space-${step});`);
  }
  expect(steps("font-size")).toEqual(["xs", "sm", "md", "lg", "xl", "2xl", "3xl"]);
  expect(steps("line-height")).toEqual(steps("font-size"));
  for (const step of steps("font-size")) {
    expect(rule(css, `.app-text[data-size="${step}"]`)).toMatch(
      new RegExp(`font-size: var\\(--app-font-size-${step}\\);\\s*line-height: var\\(--app-line-height-${step}\\);`),
    );
  }
  const tones = { ink: "text", muted: "text-muted", subtle: "text-subtle", accent: "accent", good: "good", warn: "warn", bad: "bad" };
  for (const [tone, token] of Object.entries(tones)) {
    expect(rule(css, `.app-text[data-tone="${tone}"]`)).toMatch(`color: var(--app-${token});`);
  }
});

test("caps spaces its letters by the caps tracking token, 0.06em unless the app sets it", () => {
  expect(rule(read("kit.css"), ".app-text--caps")).toMatch(/text-transform: uppercase;\s*letter-spacing: var\(--app-caps-tracking\);\s*font-weight: 500;/);
  expect(read("theme.css")).toMatch(/\n {2}--app-caps-tracking: 0\.06em;/);
});

test("Text's ink tone resets a colour it would inherit, and italic slants it", () => {
  wearKitCss();
  const quiet = mount(() => (
    <Text tone="muted">
      <Text>as its line</Text>
      <Text tone="ink" italic>
        its own
      </Text>
    </Text>
  )).firstElementChild!;
  const [plain, ink] = [...quiet.children].map((element) => getComputedStyle(element));
  expect(plain!.color).toBe(getComputedStyle(quiet).color);
  expect(ink!.color).not.toBe(plain!.color);
  expect([plain!.fontStyle, ink!.fontStyle]).toEqual(["normal", "italic"]);
});

test("grow takes the space left and shrink goes narrower than its content, each on its own, for Stack, Row and Text", () => {
  wearKitCss();
  for (const Item of [Stack, Row, Text]) {
    const styles = [...mount(() => (
      <>
        <Item />
        <Item grow />
        <Item shrink />
        <Item grow shrink />
      </>
    )).children].map((element) => {
      const { flexGrow, flexBasis, minWidth } = getComputedStyle(element);
      return [flexGrow, flexBasis, minWidth];
    });
    expect(styles).toEqual([
      ["0", "auto", "auto"],
      ["1", "0%", "auto"],
      ["0", "auto", "0px"],
      ["1", "0%", "0px"],
    ]);
  }
});

test("a Section's title is the 2xl step's size, keeping its own line height and weight", () => {
  const title = rule(read("kit.css"), ".app-section__title");
  expect(title).toMatch(/font: inherit;\s*font-size: var\(--app-font-size-2xl\);\s*font-weight: 600;/);
  expect(title).not.toMatch("line-height");
});

test("a screen's h1 is a Text at the top step", () => {
  const h1 = mount(() => (
    <Text as="h1" size="3xl">
      Devices
    </Text>
  )).firstElementChild!;
  expect([h1.tagName, h1.className, data(h1)]).toEqual(["H1", "app-text", { "data-size": "3xl" }]);
});

test("a Grid's columns are never narrower than the column minimum or the row, and never more than it asks for", () => {
  const css = read("kit.css");
  for (const columns of [2, 3, 4]) {
    expect(rule(css, `.app-grid[data-columns="${columns}"]`)).toMatch(
      `repeat(auto-fill, minmax(max(min(var(--app-grid-column-min), 100%), calc(100% / ${columns + 1} + 1px)), 1fr))`,
    );
  }
  expect(rule(css, ".app-grid__span")).toMatch(/grid-column: 1 \/ -1;/);
  expect(read("theme.css")).toMatch(/\n {2}--app-grid-column-min: /);
});

// Never called: the typecheck is the test.
export const offTheScales = () => [
  // @ts-expect-error a gap off the space scale
  <Stack gap="2xl" />,
  // @ts-expect-error a size off the type scale
  <Text size="base" />,
  // @ts-expect-error a Grid names its columns
  <Grid />,
  // @ts-expect-error a Grid is no flex item
  <Grid columns={2} grow />,
];

test("the layout and text primitives' optional props take a value that may be undefined", () => {
  const maybe = <T,>(): T | undefined => undefined;
  const root = mount(() => (
    <Stack as={maybe()} gap={maybe()}>
      <Row as={maybe()} gap={maybe()} align={maybe()} justify={maybe()} wrap={maybe()} inline={maybe()} grow={maybe()} shrink={maybe()} />
      <Grid as={maybe()} gap={maybe()} columns={2}>
        <GridSpan as={maybe()} />
      </Grid>
      <Text as={maybe()} size={maybe()} tone={maybe()} weight={maybe()} mono={maybe()} italic={maybe()} caps={maybe()} truncate={maybe()} numeric={maybe()} grow={maybe()} shrink={maybe()} />
    </Stack>
  ));
  const [row, grid, text] = [...root.firstElementChild!.children];
  expect([row!.className, data(row!)]).toEqual(["app-row", {}]);
  expect([grid!.firstElementChild!.className, text!.tagName, text!.className, data(text!)]).toEqual(["app-grid__span", "SPAN", "app-text", {}]);
});
