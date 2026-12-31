import { expect, test, vi } from "vitest";
import { createSignal } from "solid-js";

import { Badge, Button, FeedStatus, Field, FieldGroup, Form, IconButton, IconSet, Menu, MenuItem, MenuItemCheckbox, MenuItemRadio, MenuItemUnavailable, NothingYet, Notice, Segmented, Select, StatusMark, TabButton, Tabs, TextArea, Tick, Toggle, Views, viewOf } from "../src/index";
import { glyphs } from "../src/glyphs";
import { field, mount } from "../src/testing";
import { forcedColours, read, rule, sourceFiles, wearKitCss } from "./css";

test("a hovered button's edge highlights, in its own fill's edge on primary and danger, easing in except under reduced motion", () => {
  const css = read("kit.css");
  const hovered = ':hover:not(:disabled, [aria-disabled="true"])';
  expect(rule(css, `.app-btn${hovered}`)).toMatch(/border-color: var\(--app-accent\);/);
  expect(rule(css, `.app-btn--plain${hovered}`)).not.toMatch(/border-color/);
  expect(rule(css, `.app-btn--primary${hovered}`)).toMatch(/border-color: var\(--app-accent-edge\);/);
  expect(rule(css, `.app-btn--danger${hovered}`)).toMatch(/border-color: var\(--app-alert-edge\);/);
  expect(rule(css, ".app-btn:focus-visible")).not.toMatch(/border/);
  expect(rule(css, ".app-btn")).toMatch(/transition:[^;]*border-color 100ms/);
  expect(rule(css, `.app-btn--danger${hovered}`)).toMatch(/filter: /);
  expect(rule(css, `.app-btn--danger${hovered}`)).toMatch(/background: var\(--app-alert\);/);
  expect(rule(css, ".app-btn")).toMatch(/transition:[^;]*filter 100ms/);
  expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\) \{\n {2}\.app-btn \{\n {4}transition: none;/);
  expect(read("theme.css")).toMatch(/:root \{[^}]*--app-accent-edge: [^}]*--app-alert-edge: /);
});

test("the kit's controls share a line-height, a select is drawn but native under forced colours, and a pressed pill is raised", () => {
  const css = read("kit.css");
  const shared = /line-height: var\(--app-control-line-height\);/;
  expect(rule(css, ".app-btn")).toMatch(shared);
  expect(rule(css, ".app-field__input")).toMatch(shared);
  expect(rule(css, "select.app-field__input")).toMatch(/appearance: none;[^}]*background-image:/);
  expect(rule(forcedColours(css), "select.app-field__input")).toMatch(/appearance: auto;\s*background-image: none;/);
  const ring = css.lastIndexOf(
    ":is(.app-field__input, .app-btn, .app-tab, .app-menu__item, .app-popover__option, .app-switch, .app-colour-picker, .app-colour-picker__wheel, .app-colour-picker__preset, .app-colour-picker__range, .app-place-picture, .app-place-picture__range, .app-table [data-row-action], .app-search__clear):focus-visible",
  );
  expect(ring, "the forced-colours ring follows every outline: none it overrides").toBeGreaterThan(
    css.lastIndexOf("outline: none"),
  );
  expect(css.slice(ring)).toMatch(/^[^}]*outline: 2px solid Highlight;/);
  expect(rule(css, ".app-field__input:disabled")).toMatch(/background-color:/);
  expect(rule(css, ".app-tick__box")).toMatch(/inline-size: 1rem;[^}]*accent-color: var\(--app-accent\);/);
  expect(rule(css, ".app-section__head:not(:has(.app-section__blurb))")).toMatch(/align-items: center;/);
  expect(rule(css, ".app-table :where(th, td)")).toMatch(/vertical-align: baseline;/);
  expect(rule(css, ".app-table__actions .app-btn")).toMatch(/padding-block: /);
  expect(rule(css, ".app-tab[data-label]::after")).toMatch(
    /content: attr\(data-label\);[^}]*visibility: hidden;[^}]*font-weight: 600;/,
  );
  expect(css).toMatch(/\n\.app-tablist--pill \.app-tab\[aria-selected="true"\],\n\.app-tablist--pill \.app-tab\[aria-pressed="true"\] \{/);
  expect(read("theme.css")).toMatch(/:root \{[^}]*--app-control-line-height: /);
});

test("under forced colours, disabled, selected and live states keep a system colour rather than vanishing into CanvasText", () => {
  const forced = forcedColours(read("kit.css"));
  const selected = ':is([aria-selected="true"], [aria-pressed="true"]';
  expect(rule(forced, '.app-btn[aria-disabled="true"]')).toMatch(/color: GrayText;/);
  expect(rule(forced, ".app-field__input:disabled")).toMatch(/color: GrayText;/);
  expect(rule(forced, '.app-menu__item:is(:disabled, [aria-disabled="true"])')).toMatch(/color: GrayText;/);
  expect(rule(read("kit.css"), '.app-menu__item:is(:disabled, [aria-disabled="true"])')).toMatch(/color: var\(--app-text-muted\);/);
  expect(rule(forced, `.app-tab${selected}, [aria-current="page"])`)).toMatch(/border-color: Highlight;/);
  expect(rule(forced, `.app-tab:not([aria-selected="true"], [aria-pressed="true"], [aria-current="page"])`)).toMatch(
    /border-block-end-style: none;/,
  );
  for (const onHighlight of [
    `.app-tablist--pill .app-tab${selected})`,
    '.app-popover__option[aria-selected="true"]',
    '.app-menu__item[aria-current="page"]',
  ]) {
    expect(rule(forced, onHighlight), onHighlight).toMatch(/forced-color-adjust: none;\s*background: Highlight;\s*color: HighlightText;/);
  }
  expect(rule(forced, ".app-pulse")).toMatch(/background: CanvasText;/);
});

test("app-muted keeps the line's size inside a line of text and as a whole description or cell, after the rule that sets it small", () => {
  const css = read("kit.css");
  const small = css.indexOf("\n.app-muted {");
  const inherits = css.indexOf("\n:where(p, li, dd, td, th, label) .app-muted,\n:where(dd, td, th).app-muted {\n  font-size: inherit;");
  expect(small).toBeGreaterThanOrEqual(0);
  expect(inherits).toBeGreaterThan(small);
});

test("every backdrop-filter in kit.css has its -webkit- twin with the same value in the same rule, the only name Safari 17 reads", () => {
  const css = read("kit.css");
  const filters = [...css.matchAll(/(?<!-)backdrop-filter: ([^;]+);/g)];
  expect(filters).not.toEqual([]);
  for (const { index, 1: value } of filters) {
    const body = css.slice(css.lastIndexOf("{", index), css.indexOf("}", index));
    expect(body).toContain(`-webkit-backdrop-filter: ${value};`);
  }
});

test("kit.css styles no class the components do not draw", () => {
  const css = read("kit.css");
  const sources = sourceFiles().filter((file) => file.endsWith(".tsx")).map(read).join("\n");
  const drawn = new Set([...sources.matchAll(/app-[a-z0-9_-]+[a-z0-9]/g)].map(([name]) => name));
  const styled = new Set([...css.matchAll(/\.(app-[a-z0-9_-]+)/g)].map(([, name]) => name!));
  expect([...styled].filter((name) => !drawn.has(name) && !sources.includes(name.replace(/--[a-z]+$/, "--")))).toEqual([]);
});

test("Toggle is a switch named by aria-label, styled by the kit's class", () => {
  const root = mount(() => <Toggle label="Port 2" checked onChange={() => {}} />);
  const input = root.querySelector("input")!;
  expect(input.getAttribute("role")).toBe("switch");
  expect(input.className).toBe("app-switch");
  expect(input.getAttribute("aria-label")).toBe("Port 2");
  expect(input.checked).toBe(true);
});

test("a disabled Toggle is a disabled switch, drawn dimmed with a not-allowed cursor as a disabled button is", () => {
  const input = mount(() => <Toggle label="Port 2" checked={false} disabled onChange={() => {}} />).querySelector("input")!;
  expect(input.disabled).toBe(true);
  const css = read("kit.css");
  expect(rule(css, ".app-switch:disabled")).toMatch(/cursor: not-allowed;\s*opacity: 0\.55;/);
  expect(rule(css, ".app-btn:disabled,\n.app-btn[aria-disabled=\"true\"]")).toMatch(/cursor: not-allowed;\s*opacity: 0\.55;/);
});

test("a Toggle with its label shown is named by those words alone, and a click on them turns it", () => {
  const [on, setOn] = createSignal(false);
  const root = mount(() => <Toggle label="Port 2" labelShown checked={on()} onChange={setOn} />);
  const input = field("Port 2");
  expect([input.getAttribute("role"), input.hasAttribute("aria-label")]).toEqual(["switch", false]);
  expect([...input.labels!].map((label) => label.textContent)).toEqual(["Port 2"]);
  root.querySelector("span")!.click();
  expect([on(), input.checked]).toEqual([true, true]);
});

test("a disabled Toggle's shown label is dimmed as the switch is, under a not-allowed cursor, and an enabled one's is not", () => {
  wearKitCss();
  const drawn = (disabled: boolean) => {
    const words = mount(() => <Toggle label="Port 2" labelShown checked disabled={disabled} onChange={() => {}} />).querySelector("span")!;
    return [getComputedStyle(words).opacity || "1", getComputedStyle(words.parentElement!).cursor];
  };
  expect(drawn(true)).toEqual(["0.55", "not-allowed"]);
  expect(drawn(false)).toEqual(["1", "pointer"]);
});

test("a double-click on a Toggle's shown label selects no text", () => {
  expect(rule(read("kit.css"), ".app-toggle")).toMatch(/\n {2}user-select: none;/);
});

test("field() finds a switch by its label, shown or not", () => {
  mount(() => (
    <>
      <Toggle label="Port 1" checked={false} onChange={() => {}} />
      <Toggle label="Port 2" labelShown checked={false} onChange={() => {}} />
    </>
  ));
  for (const label of ["Port 1", "Port 2"]) expect(field(label).getAttribute("role")).toBe("switch");
  expect(() => field("Port 3")).toThrow('no field labelled "Port 3"');
});

test("Segmented is a radio group named by its label, its chosen option taking that option's tone", () => {
  const [value, setValue] = createSignal<"http" | "https">("http");
  const root = mount(() => (
    <Segmented
      label="Protocol"
      value={value()}
      onValue={setValue}
      options={[
        { value: "http", label: "HTTP", tone: "warn" },
        { value: "https", label: "HTTPS", tone: "good" },
      ]}
    />
  ));
  const group = root.querySelector("[role=radiogroup]")!;
  expect(root.querySelector(`#${group.getAttribute("aria-labelledby")}`)!.textContent).toBe("Protocol");
  const radios = [...root.querySelectorAll<HTMLInputElement>("input[type=radio]")];
  expect(radios.map((r) => [r.parentElement!.textContent, r.checked])).toEqual([["HTTP", true], ["HTTPS", false]]);
  expect(new Set(radios.map((r) => r.name)).size).toBe(1);
  expect(radios[1]!.parentElement!.className).toBe("app-segmented__option app-segmented__option--good");

  radios[1]!.click();
  expect(value()).toBe("https");
  expect(radios.map((r) => r.checked)).toEqual([false, true]);

  const css = read("kit.css");
  for (const tone of ["good", "warn", "bad"]) {
    expect(rule(css, `.app-segmented__option--${tone}:has(:checked)`)).toMatch(`background: var(--app-${tone}-bg);`);
  }
  expect(rule(forcedColours(css), ".app-segmented__option:has(:checked)")).toMatch(/background: Highlight;/);
});

test("Views is a pill strip of tabs over the one panel its selection names, the first for an unknown one", () => {
  const views = [
    { id: "served", label: "Served", panel: () => "the served panel" },
    { id: "trusted", label: "Trusted", panel: () => "the trusted panel" },
  ] as const;
  expect(viewOf(views, "trusted")).toBe("trusted");
  expect(viewOf(views, "nope")).toBe("served");
  expect(viewOf(views, undefined)).toBe("served");
  const sharing = [views[0], { ...views[1], also: [{ id: "pinned", label: "Pinned" }] }];
  expect(viewOf(sharing, "pinned"), "a pill in also is selected, not the first view").toBe("pinned");

  const root = mount(() => <Views aria-label="Certificates" group="certs" views={views} selected="nope" onChange={() => {}} />);
  expect(root.querySelector("[role=tablist]")!.className).toBe("app-tablist app-tablist--pill");
  expect(root.querySelector("#tab-certs-served")!.getAttribute("aria-selected")).toBe("true");
  expect(root.textContent).toContain("the served panel");
  expect(root.textContent).not.toContain("the trusted panel");
});

test("a tab, and a TabButton labelled in words, carry the label that reserves their selected width", () => {
  const strip = mount(() => (
    <Tabs aria-label="Sections" tabs={[{ id: "a", label: "Audit trail" }]} selected="a" onChange={() => {}} />
  ));
  const tab = strip.querySelector("button")!;
  expect([tab.className, tab.dataset.label, tab.textContent]).toEqual(["app-tab", "Audit trail", "Audit trail"]);
  expect(strip.querySelector("[role=tablist]")!.className, "no variant keeps the plain strip").toBe("app-tablist");

  const button = mount(() => <TabButton selected>Errors</TabButton>).querySelector("button")!;
  expect([button.dataset.label, button.getAttribute("aria-pressed"), button.textContent]).toEqual(["Errors", "true", "Errors"]);
});

test("a tab labelled with an element draws it as its name, and again hidden and bold to reserve its selected width", () => {
  const strip = mount(() => (
    <Tabs aria-label="Sections" tabs={[{ id: "a", label: () => <>Errors <b>3</b></> }]} selected="a" onChange={() => {}} />
  ));
  const tab = strip.querySelector("button")!;
  expect(tab.hasAttribute("data-label")).toBe(false);
  expect(tab.innerHTML).toBe(
    '<span class="app-tab__face">Errors <b>3</b></span><span class="app-tab__face app-tab__sizer" aria-hidden="true">Errors <b>3</b></span>',
  );
  expect(rule(read("kit.css"), ".app-tab__sizer")).toMatch(/block-size: 0;\s*overflow: hidden;\s*visibility: hidden;\s*font-weight: 600;/);
});

test("Tick is an inline label hanging its hint beside a box the kit styles, with no paragraph around it", () => {
  const root = mount(() => <Tick label="Accounts" hint="every password" checked onChange={() => {}} />);
  expect(root.innerHTML).toMatch(
    /^<label class="app-tick__label"><input type="checkbox" class="app-tick__box"[^>]*><span>Accounts<small> — every password<\/small><\/span><\/label>$/,
  );
  expect(root.querySelector("input")!.checked).toBe(true);
  expect(rule(read("kit.css"), ".app-tick__label")).toMatch(/display: inline-grid;/);
});

test("a field has no margin of its own, and a Form or a Confirm spaces the fields directly inside it, leaving a Dialog's to its layout", () => {
  const css = read("kit.css");
  expect(rule(css, ".app-field")).not.toMatch(/margin/);
  expect(rule(css, ":where(.app-form, .app-confirm, .app-confirm > .app-dialog__body) > .app-field")).toMatch(/margin-block-end: 1rem;/);
  expect(css).not.toMatch(/\.app-dialog\) > \.app-field/);
  const root = mount(() => (
    <Form act={async () => {}}>
      <Field label="Name" />
    </Form>
  ));
  expect(root.querySelector("form.app-form > .app-field")).not.toBeNull();
});

test("a FieldGroup is a group named by its label and described by its hint, each field inside still named by its own", () => {
  const root = mount(() => (
    <FieldGroup label="Address" hint="Where it listens" class="mine">
      <Field label="Host" labelHidden />
      <Field label="Port" labelHidden />
    </FieldGroup>
  ));
  const group = root.querySelector('[role="group"]')!;
  expect(group.className).toBe("app-field app-field--group mine");
  const label = document.getElementById(group.getAttribute("aria-labelledby")!)!;
  expect([label.tagName, label.className, label.textContent]).toEqual(["SPAN", "app-field__label", "Address"]);
  const note = document.getElementById(group.getAttribute("aria-describedby")!)!;
  expect([note.className, note.textContent]).toEqual(["app-field__note", "Where it listens"]);
  expect(group.hasAttribute("aria-invalid")).toBe(false);
  const port = field("Port");
  expect(group.contains(port)).toBe(true);
  expect(document.querySelector(`label[for="${port.id}"]`)!.textContent).toBe("Port");
  expect(port.getAttribute("aria-describedby")).toBeNull();
});

test("a FieldGroup's error replaces its hint, a hidden label still names it, and with no note it is described by nothing", () => {
  const [error, setError] = createSignal<string | undefined>("Port is taken");
  const group = mount(() => (
    <FieldGroup label="Address" labelHidden hint="Where it listens" error={error()}>
      <Field label="Port" labelHidden />
    </FieldGroup>
  )).firstElementChild!;
  expect(document.getElementById(group.getAttribute("aria-labelledby")!)!.className).toBe("app-field__label app-visually-hidden");
  const note = () => document.getElementById(group.getAttribute("aria-describedby")!)!;
  expect([note().className, note().textContent]).toEqual(["app-field__note app-field__note--bad", "Port is taken"]);
  setError("");
  expect([note().className, note().textContent]).toEqual(["app-field__note", "Where it listens"]);
  const bare = mount(() => (
    <FieldGroup label="Address" hint={undefined} error={undefined}>
      <Field label="Host" labelHidden />
    </FieldGroup>
  )).firstElementChild!;
  expect(bare.hasAttribute("aria-describedby")).toBe(false);
  expect(bare.querySelector(".app-field__note")).toBeNull();
});

test("a FieldGroup is spaced as a field by a Form or a Section, and the fields inside it are not spaced again", () => {
  expect(read("kit.css"), "no container spaces a field it does not hold directly").not.toMatch(/\.app-[a-z-]+\)? \.app-field[ ,:{]/);
  const root = mount(() => (
    <Form act={async () => {}}>
      <FieldGroup label="Address">
        <Field label="Port" labelHidden />
      </FieldGroup>
    </Form>
  ));
  expect(root.querySelector("form.app-form > .app-field--group > .app-field")).not.toBeNull();
});

test("labelHidden keeps each control's label, still found by field(), out of sight and out of the flow, its hint still shown", () => {
  const root = mount(() => (
    <>
      <Field label="Name" labelHidden hint="As shown" />
      <Select label="Role" labelHidden hint="Who it is">
        <option>operator</option>
      </Select>
      <TextArea label="Key" labelHidden hint="PEM" />
    </>
  ));
  for (const [label, tag] of [["Name", "INPUT"], ["Role", "SELECT"], ["Key", "TEXTAREA"]] as const) {
    const control = field(label);
    expect(control.tagName).toBe(tag);
    const own = document.querySelector(`label[for="${control.id}"]`)!;
    expect(own.className).toBe("app-field__label app-visually-hidden");
    expect(document.getElementById(control.getAttribute("aria-describedby")!)!.className).toBe("app-field__note");
  }
  expect(root.querySelectorAll(".app-field__note")).toHaveLength(3);
  expect(mount(() => <Field label="Shown" />).querySelector("label")!.className).toBe("app-field__label");

  const css = read("kit.css");
  expect(rule(css, ".app-visually-hidden")).toMatch(/position: absolute;[^}]*margin: -1px;/);
  expect(css.indexOf("\n.app-visually-hidden {")).toBeGreaterThan(css.indexOf("\n.app-field__label {"));
});

test("hint and error take a string that may be undefined", () => {
  const maybe = (): string | undefined => undefined;
  const root = mount(() => (
    <>
      <Field label="Name" hint={maybe()} error={maybe()} />
      <Select label="Role" hint={maybe()} error={maybe()} />
      <TextArea label="Key" hint={maybe()} error={maybe()} />
    </>
  ));
  expect(root.querySelector(".app-field__note")).toBeNull();
});

test("NothingYet shows its label under a picture a screen reader skips, and a note only when given one", () => {
  const bare = mount(() => <NothingYet label="No widgets yet" />);
  const svg = bare.querySelector("svg")!;
  expect(svg.getAttribute("aria-hidden")).toBe("true");
  expect(svg.getAttribute("stroke")).toBe("currentColor");
  expect(bare.innerHTML).not.toMatch(/role="img"|aria-label/);
  expect(bare.innerHTML).toContain('<p class="app-nothing-yet__label">No widgets yet</p>');
  expect(bare.innerHTML).not.toContain("app-nothing-yet__note");

  const noted = mount(() => <NothingYet label="No widgets yet" note="Commission one to watch it." />);
  expect(noted.innerHTML).toContain('No widgets yet</p><p class="app-nothing-yet__note">Commission one to watch it.</p>');
});

test("NothingYet's action comes after its note, is created once, and leaves nothing behind when there is none", () => {
  let created = 0;
  const Add = () => {
    created++;
    return <button type="button">Add a widget</button>;
  };
  const [offered, setOffered] = createSignal(true);
  const root = mount(() => (
    <NothingYet label="No widgets yet" note="Commission one to watch it." action={offered() ? <Add /> : undefined} />
  ));
  expect(root.textContent).toBe("No widgets yetCommission one to watch it.Add a widget");
  expect(created).toBe(1);
  setOffered(false);
  expect(root.innerHTML).toBe(mount(() => <NothingYet label="No widgets yet" note="Commission one to watch it." />).innerHTML);
});

test("a current MenuItem says so on the menu item itself, drawn bold as a selected option is, and another does not", () => {
  const html = mount(() => (
    <>
      <MenuItem current onSelect={() => {}}>Here</MenuItem>
      <MenuItem onSelect={() => {}}>There</MenuItem>
    </>
  )).innerHTML;
  expect(html).toMatch(/^<button [^>]*role="menuitem"[^>]*aria-current="page"[^>]*>Here<\/button><button (?![^>]*aria-current)[^>]*>There<\/button>$/);
  expect(rule(read("kit.css"), '.app-menu__item[aria-current="page"]')).toMatch(/font-weight: 600;/);
});

test("an opened Menu focuses its checked radio item when none is current, and keeps its current item first", () => {
  const cases: [current: boolean, focused: string][] = [[false, "Dark"], [true, "Settings"]];
  for (const [current, focused] of cases) {
    const root = mount(() => (
      <Menu aria-label="Scheme">
        <MenuItemRadio checked={false} onSelect={() => {}}>Light</MenuItemRadio>
        <MenuItemRadio checked onSelect={() => {}}>Dark</MenuItemRadio>
        <MenuItem current={current} onSelect={() => {}}>Settings</MenuItem>
      </Menu>
    ));
    root.querySelector<HTMLElement>(".app-menu__trigger")!.click();
    expect(document.activeElement!.textContent).toBe(focused);
  }
});

test("choosing a MenuItemCheckbox leaves its Menu open, and choosing a MenuItemRadio closes it", () => {
  const [wrap, setWrap] = createSignal(false);
  const chose = vi.fn();
  const root = mount(() => (
    <Menu aria-label="View">
      <MenuItemCheckbox checked={wrap()} onSelect={() => setWrap(!wrap())}>Wrap</MenuItemCheckbox>
      <MenuItemRadio checked={false} onSelect={chose}>Dark</MenuItemRadio>
    </Menu>
  ));
  const trigger = root.querySelector<HTMLElement>(".app-menu__trigger")!;
  const item = (name: string) => [...root.querySelectorAll<HTMLElement>("[role^=menuitem]")].find((b) => b.textContent === name)!;
  trigger.click();
  item("Wrap").click();
  expect(trigger.getAttribute("aria-expanded")).toBe("true");
  expect(item("Wrap").getAttribute("aria-checked")).toBe("true");
  item("Dark").click();
  expect(chose).toHaveBeenCalledOnce();
  expect(trigger.getAttribute("aria-expanded")).toBe("false");
});

test("an opened Menu focuses its current item, and its first when none is current", () => {
  const cases: [current: number | undefined, focused: string][] = [[1, "Two"], [undefined, "One"]];
  for (const [current, focused] of cases) {
    const root = mount(() => (
      <Menu aria-label="Apps">
        <MenuItem current={current === 0} onSelect={() => {}}>One</MenuItem>
        <MenuItem current={current === 1} onSelect={() => {}}>Two</MenuItem>
        <MenuItem onSelect={() => {}}>Three</MenuItem>
      </Menu>
    ));
    root.querySelector<HTMLElement>(".app-menu__trigger")!.click();
    expect(document.activeElement!.textContent).toBe(focused);
  }
});

test("a MenuItemCheckbox and a MenuItemRadio say their role and whether they are checked, marked by IconSet's check", () => {
  const html = mount(() => (
    <IconSet icons={{ check: () => "✓" }}>
      <MenuItemCheckbox checked onSelect={() => {}}>Wrap</MenuItemCheckbox>
      <MenuItemCheckbox checked={false} onSelect={() => {}}>Numbers</MenuItemCheckbox>
      <MenuItemRadio checked onSelect={() => {}}>Light</MenuItemRadio>
      <MenuItemRadio checked={false} onSelect={() => {}}>Dark</MenuItemRadio>
    </IconSet>
  )).innerHTML;
  const mark = (checked: boolean) => `<span class="app-menu__check" aria-hidden="true">${checked ? "✓" : ""}</span>`;
  const items = [...html.matchAll(/<button [^>]*role="([^"]+)"[^>]*aria-checked="([^"]+)"[^>]*>(.*?)<\/button>/g)].map((m) => m.slice(1));
  expect(items).toEqual([
    ["menuitemcheckbox", "true", `${mark(true)}Wrap`],
    ["menuitemcheckbox", "false", `${mark(false)}Numbers`],
    ["menuitemradio", "true", `${mark(true)}Light`],
    ["menuitemradio", "false", `${mark(false)}Dark`],
  ]);
  expect(mount(() => <MenuItem onSelect={() => {}}>Plain</MenuItem>).innerHTML).not.toMatch(/aria-checked|app-menu__check/);
});

test("a Menu's trigger is plain unless given a tone, a plain or default one is drawn pressed while open, and only a plain one is tight", () => {
  const trigger = (props: { tone?: "default" | "primary" }) =>
    mount(() => <Menu aria-label="Actions" {...props}>{null}</Menu>).querySelector(".app-menu__trigger")!.className;
  expect(trigger({})).toBe("app-btn app-btn--plain app-menu__trigger");
  expect(trigger({ tone: "primary" })).toBe("app-btn app-btn--primary app-menu__trigger");
  expect(trigger({ tone: "default" })).toBe("app-btn app-menu__trigger");
  const css = read("kit.css");
  expect(rule(css, '.app-menu__trigger[aria-expanded="true"]:not(.app-btn--primary, .app-btn--danger, .app-btn--link)')).toMatch(
    /background: var\(--app-surface-sunken\);/,
  );
  expect(rule(css, ".app-btn--plain.app-menu__trigger")).toMatch(/padding: 0\.25rem 0\.5rem;/);
});

test("MenuItemUnavailable is a focusable menu item that says why it is unavailable", () => {
  const html = mount(() => <MenuItemUnavailable why="scan the card first">Set network…</MenuItemUnavailable>).innerHTML;
  expect(html).toMatch(/^<button [^>]*role="menuitem"/);
  expect(html).toMatch(/aria-disabled="true"/);
  expect(html, "a disabled button cannot take focus").not.toMatch(/ disabled[ >=]|tabindex="-1"/);
  expect(html).toMatch(/>Set network… <small>— scan the card first<\/small><\/button>$/);
});

test("MenuItemUnavailable without a why is greyed with no reason after its label", () => {
  const html = mount(() => <MenuItemUnavailable>Delete…</MenuItemUnavailable>).innerHTML;
  expect(html).toMatch(/^<button [^>]*aria-disabled="true"[^>]*>Delete…<\/button>$/);
  expect(mount(() => <MenuItemUnavailable why={null}>Delete…</MenuItemUnavailable>).innerHTML).toBe(html);
});

test("a disabled MenuItem whose why is null is greyed with no reason under its label", () => {
  mount(() => (
    <Menu aria-label="Actions">
      <MenuItem disabled why={null} onSelect={() => {}}>Renew</MenuItem>
    </Menu>
  ));
  document.querySelector<HTMLElement>(".app-menu__trigger")!.click();
  expect(document.querySelector(".app-menu__item")!.outerHTML).toMatch(/aria-disabled="true"[^>]*>Renew<\/button>$/);
});

test("a Menu starts its words at the start, whatever the alignment of the table cell around it", () => {
  const css = read("kit.css");
  expect(rule(css, ".app-menu")).toMatch(/text-align: start;/);
  expect(rule(css, ".app-menu__item"), "a button centres its own").toMatch(/text-align: start;/);
});

test("a Notice given nothing draws nothing, and one given words draws them in its tone's live region", () => {
  for (const nothing of [undefined, null, false, true, "", [], [undefined, ""]]) {
    expect(mount(() => <Notice tone="bad">{nothing}</Notice>).innerHTML, String(nothing)).toBe("");
  }
  expect(mount(() => <Notice tone="bad">The server refused.</Notice>).innerHTML).toBe(
    '<div class="app-notice app-notice--bad" role="alert">The server refused.</div>',
  );
});

test("a StatusMark is read as its label, draws its tone's glyph in the tone's colour, and takes an IconSet's", () => {
  const root = mount(() => (
    <>
      <StatusMark tone="good" label="Proved" />
      <StatusMark tone="neutral" label="Not tested" />
      <IconSet icons={{ bad: () => "✗" }}>
        <StatusMark tone="bad" label="Failed" />
      </IconSet>
    </>
  ));
  const [good, neutral, bad] = root.querySelectorAll(".app-status-mark");
  expect(good!.getAttribute("role")).toBe("img");
  expect(good!.getAttribute("aria-label")).toBe("Proved");
  expect(good!.className).toBe("app-status-mark app-status-mark--good");
  expect(good!.innerHTML).toBe(mount(glyphs.good).innerHTML);
  expect(neutral!.className).toBe("app-status-mark");
  expect(bad!.textContent).toBe("✗");
  const css = read("kit.css");
  expect(rule(css, ".app-status-mark")).toMatch(/color: var\(--app-text-muted\);/);
  for (const tone of ["good", "warn", "bad"]) expect(rule(css, `.app-status-mark--${tone}`)).toMatch(`color: var(--app-${tone});`);
});

test("a Badge takes a class, and a solid one fills with its tone under inverted text, kept under forced colours", () => {
  const root = mount(() => (
    <>
      <Badge tone="good" class="count">Up</Badge>
      <Badge tone="bad" variant="solid">Down</Badge>
      <Badge tone="neutral" variant="solid">Idle</Badge>
    </>
  ));
  expect([...root.querySelectorAll("span")].map((b) => b.className)).toEqual([
    "app-badge app-badge--good count",
    "app-badge app-badge--bad app-badge--solid",
    "app-badge app-badge--solid",
  ]);
  const css = read("kit.css");
  expect(rule(css, ".app-badge--solid")).toMatch(/background: var\(--app-text-muted\);[^}]*color: var\(--app-text-inverted\);/);
  for (const tone of ["good", "warn", "bad"])
    expect(rule(css, `.app-badge--solid.app-badge--${tone}`)).toMatch(`background: var(--app-${tone});\n  border-color: var(--app-${tone});`);
  expect(rule(forcedColours(css), ".app-badge.app-badge--solid")).toMatch(/forced-color-adjust: none;[^}]*background: CanvasText;[^}]*color: Canvas;/);
});

test("the status glyphs share one outline, a circle of radius 9, and each draws a different mark", () => {
  const drawn = (["good", "warn", "bad", "neutral"] as const).map((tone) => mount(glyphs[tone]).innerHTML);
  expect(new Set(drawn).size).toBe(4);
  for (const svg of drawn.slice(0, 3)) expect(svg).toMatch(/<circle cx="12" cy="12" r="9"/);
  expect(drawn[3]).toMatch(/A9 9 0 0 1/);
});

test("FeedStatus counts the age of the last event up each second, and stops when unmounted", () => {
  vi.useFakeTimers({ now: 100_000 });
  const root = mount(() => <FeedStatus live heard={97_000} />);
  expect(root.textContent).toBe("Live · 3s ago");
  vi.advanceTimersByTime(2_000);
  expect(root.textContent).toBe("Live · 5s ago");
});

test("an IconSet replaces the glyphs it names below it, keeping the outer set's others", () => {
  const root = mount(() => (
    <IconSet icons={{ more: () => "…", empty: () => <i>outer</i> }}>
      <IconSet icons={{ empty: () => <b>inner</b> }}>
        <Menu aria-label="Actions">{null}</Menu>
        <NothingYet label="Nothing" />
      </IconSet>
    </IconSet>
  ));
  expect(root.querySelector(".app-menu__trigger")!.textContent).toBe("…");
  expect(root.querySelector(".app-nothing-yet")!.innerHTML).toMatch(/^<b>inner<\/b>/);

  const plain = mount(() => <Menu aria-label="Actions">{null}</Menu>);
  expect(plain.querySelector('.app-menu__trigger > svg[viewBox="0 0 24 24"] > circle')!.namespaceURI).toBe("http://www.w3.org/2000/svg");
  expect(rule(read("kit.css"), ".app-menu__trigger > svg")).toMatch(/margin-block: calc\(\(var\(--app-control-line-height\) - 1\) \* 0\.5em\);/);
});

test("the default glyphs carry no inline style, their stroke width and sun coming from kit.css, over an icon button's", () => {
  for (const glyph of Object.values(glyphs)) {
    const root = mount(glyph);
    expect(root.querySelectorAll("[style]")).toHaveLength(0);
    expect(root.querySelector("svg")!.getAttribute("class")).toBe("ws-icon");
    expect(root.querySelector("svg")!.getAttribute("stroke-width")).toBe("2");
  }
  expect([...mount(glyphs.schemeLight).querySelectorAll("svg > *")].map((part) => part.getAttribute("class"))).toEqual(["ws-icon-sun", "ws-icon-sun"]);
  const css = read("kit.css");
  expect(rule(css, "svg.ws-icon")).toMatch(/stroke-width: var\(--icon-stroke, 2\);/);
  expect(rule(css, ".ws-icon-sun")).toMatch(/stroke: var\(--icon-sun, currentColor\);/);
  expect(css.indexOf("\nsvg.ws-icon {")).toBeGreaterThan(css.indexOf("\n.app-btn--icon svg {"));
});

test("a Menu given chevron draws IconSet's chevron after its face, out of its name, and one without draws none", () => {
  const trigger = (root: HTMLElement) => root.querySelector<HTMLElement>(".app-menu__trigger")!;
  const plain = trigger(mount(() => <Menu aria-label="admin, Admin, account" trigger="admin">{null}</Menu>));
  const marked = trigger(mount(() => <Menu aria-label="admin, Admin, account" trigger="admin" chevron>{null}</Menu>));
  expect(plain.querySelector(".app-menu__chevron")).toBeNull();
  expect(marked.getAttribute("aria-label")).toBe(plain.getAttribute("aria-label"));
  expect(marked.innerHTML).toMatch(/^admin<span class="app-menu__chevron" aria-hidden="true"><svg [^>]*viewBox="0 0 24 24"/);
  expect(rule(read("kit.css"), '.app-menu__trigger[aria-expanded="true"] .app-menu__chevron')).toMatch(/rotate: 180deg;/);

  const own = trigger(mount(() => (
    <IconSet icons={{ chevron: () => "▾" }}>
      <Menu aria-label="Actions" chevron>{null}</Menu>
    </IconSet>
  )));
  expect(own.querySelector(".app-menu__chevron")!.textContent).toBe("▾");
});

test("buttons and fields take their padding and font size from the density tokens, which default to today's 37.2px", () => {
  const css = read("kit.css");
  const theme = read("theme.css");
  expect(rule(css, ".app-btn")).toMatch(
    /font-size: var\(--app-control-text\);[^}]*padding: var\(--app-control-pad-y\) calc\(var\(--app-control-pad-x\) \+ 0\.25rem\);/,
  );
  expect(rule(css, ".app-btn--icon")).toMatch(/padding: var\(--app-control-pad-y\);/);
  expect(rule(css, ".app-field__input")).toMatch(
    /font-size: var\(--app-control-text\);[^}]*padding: var\(--app-control-pad-y\) var\(--app-control-pad-x\);/,
  );

  const token = (name: string) => theme.match(new RegExp(`\\n  --app-${name}: ([^;]+);`))![1];
  expect([token("control-pad-y"), token("control-pad-x"), token("control-text")]).toEqual(["0.5rem", "0.65rem", "1em"]);
  const rem = (value: string) => Number(value.replace(/r?em$/, "")) * 16;
  const height = rem(token("control-text")!) * Number(token("control-line-height")) + 2 * rem(token("control-pad-y")!) + 2;
  expect(height).toBeCloseTo(37.2);
});

function compactPadPx(fontPx: number, lineHeight: number): number {
  const value = rule(read("kit.css"), ".app-btn--compact").match(/--app-control-pad-y: ([^;]+);/)![1]!;
  const arithmetic = value
    .replace(/var\(--app-control-line-height\)/g, String(lineHeight))
    .replace(/([\d.]+)rem/g, (_, n) => String(Number(n) * 16))
    .replace(/([\d.]+)em/g, (_, n) => String(Number(n) * fontPx))
    .replace(/([\d.]+)px/g, "$1")
    .replace(/max\(/g, "Math.max(");
  expect(arithmetic.replace(/Math\.max/g, "")).toMatch(/^[\d.\s()+\-*/,]+$/);
  return Function(`return ${arithmetic}`)() as number;
}

test("a compact button is 28px tall at any control text size and line height, the icon button square", () => {
  const root = mount(() => (
    <>
      <Button size="compact" pending>Save</Button>
      <IconButton size="compact" label="Close">
        <svg />
      </IconButton>
    </>
  ));
  const [save, close] = root.querySelectorAll("button");
  expect(save!.className).toBe("app-btn app-btn--compact");
  expect(save!.disabled).toBe(true);
  expect(close!.className).toBe("app-btn app-btn--plain app-btn--compact app-btn--icon");
  expect(mount(() => <Button>Save</Button>).querySelector("button")!.className).toBe("app-btn");

  const css = read("kit.css");
  const border = 2 * Number(rule(css, ".app-btn").match(/\n  border: (\d+)px /)![1]);
  const defaultLineHeight = Number(read("theme.css").match(/\n  --app-control-line-height: ([^;]+);/)![1]);
  const glyphEm = Number(rule(css, ".app-btn--icon svg").match(/block-size: ([\d.]+)em;/)![1]);
  expect(rule(css, ".app-btn--icon")).toMatch(/padding: var\(--app-control-pad-y\);/);
  for (const fontPx of [14, 16]) {
    for (const lineHeight of [defaultLineHeight, 1.5]) {
      expect(fontPx * lineHeight + 2 * compactPadPx(fontPx, lineHeight) + border).toBeCloseTo(28);
    }
    expect(fontPx * glyphEm + 2 * compactPadPx(fontPx, defaultLineHeight) + border).toBeCloseTo(28);
  }
  expect(compactPadPx(20, 1.5)).toBe(0);
});

test("a disabled primary button's text reads its own token, the accent's contrast by default", () => {
  const disabled = rule(read("kit.css"), ".app-btn--primary:disabled,\n.app-btn--primary[aria-disabled=\"true\"]");
  expect(disabled).toMatch(/color: var\(--app-accent-disabled-contrast\);[^}]*background: var\(--app-accent-disabled\);/);
  expect(read("theme.css")).toMatch(/:root \{[^}]*--app-accent-disabled-contrast: var\(--app-accent-contrast\);/);
});

test("a prose TextArea is in the body font at its own height, and the default one stays monospace and tall", () => {
  const pasted = mount(() => <TextArea label="Key" />).querySelector("textarea")!;
  const prose = mount(() => <TextArea label="Notes" variant="prose" />).querySelector("textarea")!;
  expect(pasted.className).toBe("app-field__input app-field__input--multiline");
  expect(prose.className).toBe("app-field__input app-field__input--prose");
  const css = read("kit.css");
  expect(rule(css, ".app-field__input--multiline")).toMatch(/min-height: 9rem;[^}]*font-family: var\(--app-font-mono\);/);
  expect(rule(css, ".app-field__input--prose")).not.toMatch(/min-height|font-family|font-size/);
});

test("a link button is underlined text in the line's own font, with no box even on hover, and keeps the buttons' ring", () => {
  const button = mount(() => <Button tone="link">resend the code</Button>).querySelector("button")!;
  expect(button.className).toBe("app-btn app-btn--link");
  const css = read("kit.css");
  expect(rule(css, ".app-btn--link")).toMatch(
    /display: inline;\s*padding: 0;\s*border-color: transparent;\s*background: transparent;\s*font-size: inherit;\s*font-weight: inherit;\s*line-height: inherit;\s*text-decoration: underline;/,
  );
  expect(rule(css, ".app-btn--link")).not.toMatch(/color: var/);
  expect(rule(css, '.app-btn--link:hover:not(:disabled, [aria-disabled="true"])')).toMatch(
    /border-color: transparent;\s*background: transparent;/,
  );
});

test("a lone field or empty state in a section is spaced from what follows, and a muted note stops at 60ch", () => {
  const css = read("kit.css");
  expect(rule(css, ":where(.app-section) > :where(.app-field, .app-nothing-yet):not(:last-child)")).toMatch(
    /margin-block-end: 1rem;/,
  );
  expect(rule(css, ":where(.app-section) > .app-muted")).toMatch(/max-width: 60ch;/);
});

test("a section head's buttons and a dialog's Copy keep their words on one line", () => {
  const css = read("kit.css");
  expect(rule(css, ".app-section__head .app-btn")).toMatch(/white-space: nowrap;/);
  expect(rule(css, ".app-dialog__actions .app-copy")).toMatch(/white-space: nowrap;/);
});

test("a pre in a notice keeps its line breaks and spacing, in monospace", () => {
  expect(rule(read("kit.css"), ".app-notice > pre")).toMatch(/font-family: var\(--app-font-mono\);[^}]*white-space: pre-wrap;/);
});
