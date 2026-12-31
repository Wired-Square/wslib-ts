import type { JSX } from "solid-js";
import { expect, expectTypeOf, test } from "vitest";

import { Badge, BatteryGauge, Button, Form, IconSet, Menu, Progress, SchemePicker, Section, TextArea } from "../src/index";
import type * as kit from "../src/index";
import { mount } from "../src/testing";
import type { MountOptions } from "../src/testing";

/** The optional keys of `P` that refuse an explicit `undefined`. */
type Refusing<P> = {
  [K in keyof P]-?: {} extends Pick<P, K> ? (Record<K, undefined> extends Pick<P, K> ? never : K) : never;
}[keyof P];

type Kit = typeof kit;

/** Solid's own types refuse the first three, and `PickFile` takes exactly one of the others. */
type Exempt = "innerHTML" | "innerText" | "textContent" | "onFile" | "onText";

/** `"Badge.title"` for a component's prop that refuses. */
type Refused = {
  [N in keyof Kit]: N extends Capitalize<N>
    ? Kit[N] extends (props: infer P) => JSX.Element
      ? `${N}.${Exclude<Refusing<P> & string, Exempt>}`
      : never
    : never;
}[keyof Kit];

test("every component's optional props, and the kit's options, take an explicit undefined", () => {
  expectTypeOf<Refusing<{ a?: string; b?: string | undefined; c: string }>>().toEqualTypeOf<"a">();
  expectTypeOf<Refused>().toBeNever();

  expectTypeOf<
    | Refusing<kit.ColourBrightness>
    | Refusing<kit.Routed>
    | Refusing<kit.Segment<string>>
    | Refusing<kit.View<string>>
    | Refusing<MountOptions>
    | Refusing<NonNullable<Parameters<typeof kit.createAction>[0]>>
    | Refusing<NonNullable<Parameters<typeof kit.formatWhen>[2]>>
    | Refusing<NonNullable<ConstructorParameters<typeof kit.Refusal>[1]>>
  >().toBeNever();
});

test("a Dialog whose undismissible is undefined still needs an onClose", () => {
  expectTypeOf<{ undismissible: undefined; onClose: () => void; children: null }>().toExtend<kit.DialogProps>();
  expectTypeOf<{ undismissible: undefined; children: null }>().not.toExtend<kit.DialogProps>();
});

test("a prop given undefined is drawn as one left out", () => {
  const drawn = (screen: () => JSX.Element) => mount(screen).innerHTML.replace(/cl-\d+/g, "id");
  const act = async () => {};
  for (const [given, leftOut] of [
    [() => <Badge tone="good" variant={undefined}>On</Badge>, () => <Badge tone="good">On</Badge>],
    [
      () => <BatteryGauge label="Shed" level={undefined} flow={undefined} colour={undefined} class={undefined} />,
      () => <BatteryGauge label="Shed" />,
    ],
    [() => <Button tone={undefined}>Save</Button>, () => <Button>Save</Button>],
    [() => <Form act={act} verb={undefined}>Name</Form>, () => <Form act={act}>Name</Form>],
    [() => <Progress label="Copying" value={0.5} max={undefined} />, () => <Progress label="Copying" value={0.5} />],
    [() => <SchemePicker choices={undefined} />, () => <SchemePicker />],
    [() => <Section title="Keys" level={undefined}>None</Section>, () => <Section title="Keys">None</Section>],
    [() => <TextArea label="Key" variant={undefined} />, () => <TextArea label="Key" />],
  ] as const)
    expect(drawn(given)).toBe(drawn(leftOut));
});

test("a glyph given to an IconSet as undefined keeps the outer set's", () => {
  const root = mount(() => (
    <IconSet icons={{ more: () => "…" }}>
      <IconSet icons={{ more: undefined }}>
        <Menu aria-label="Actions">{null}</Menu>
      </IconSet>
    </IconSet>
  ));
  expect(root.querySelector(".app-menu__trigger")!.textContent).toBe("…");
});
