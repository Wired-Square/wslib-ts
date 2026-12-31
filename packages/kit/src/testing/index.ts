/**
 * For an app's vitest suite over the kit, in jsdom: name
 * `@wired-square/kit/testing/setup` in `setupFiles`, mount a screen, and find
 * what a person would by its words.
 */
export { mount, unmountAll } from "./mount";
export type { MountOptions, Wrapped, YieldingMountOptions } from "./mount";

export function button(text: string): HTMLButtonElement {
  const found = [...document.querySelectorAll("button")].find((b) => b.textContent?.trim() === text);
  if (!found) throw new Error(`no button reading "${text}"`);
  return found;
}

/** The input the label reading `label` names, or whose `aria-label` it is. */
export function field(label: string): HTMLInputElement {
  const found = [...document.querySelectorAll("label")].find((l) => l.textContent?.trim() === label);
  const input = found
    ? (document.getElementById(found.htmlFor) ?? found.querySelector("input"))
    : named("input", (control) => control.getAttribute("aria-label"), label);
  if (!input) throw new Error(`no field labelled "${label}"`);
  return input as HTMLInputElement;
}

/** `value` typed into the field labelled `label`, as one input event. */
export function type(label: string, value: string) {
  const input = field(label);
  input.value = value;
  input.dispatchEvent(new Event("input", { bubbles: true }));
}

const named = (selector: string, nameOf: (found: HTMLElement) => string | null, name: string | RegExp) =>
  [...document.querySelectorAll<HTMLElement>(selector)].find((found) => {
    const words = nameOf(found)?.trim() ?? "";
    return typeof name === "string" ? words === name : words.search(name) >= 0;
  });

/** Opens the `Menu` whose `aria-label` is `name`, or matches it. */
export function openMenu(name: string | RegExp) {
  const trigger = named("[aria-haspopup=menu]", (found) => found.getAttribute("aria-label"), name);
  if (!trigger) throw new Error(`no menu named "${name}"`);
  trigger.click();
  if (trigger.getAttribute("aria-expanded") !== "true") throw new Error(`the menu named "${name}" did not open`);
}

function menuItem(name: string | RegExp): HTMLElement {
  const found = named("[role^=menuitem]", (item) => item.textContent, name);
  if (!found) throw new Error(`no item reading "${name}" in an open menu`);
  return found;
}

/** Chooses the open menu's item that reads `name`, its `why` included, or matches it. */
export const chooseItem = (name: string | RegExp) => menuItem(name).click();

/** Whether the open menu's item that reads `name`, or matches it, is there but cannot be chosen. */
export const itemDisabled = (name: string | RegExp) => menuItem(name).getAttribute("aria-disabled") === "true";

export const text = () => document.body.textContent ?? "";
