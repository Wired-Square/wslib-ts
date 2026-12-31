import { For, Show, createSignal } from "solid-js";
import { chooseScheme } from "@wired-square/kit/core";
import type { Scheme } from "@wired-square/kit/core";

import { IconButton } from "./Button";
import { Menu, MenuItemRadio } from "./Menu";
import { useIcons } from "./icons";
import type { KitIcons } from "./icons";

const WORDS: Record<Scheme, string> = {
  system: "System",
  light: "Light",
  dark: "Dark",
};

const ALL = Object.keys(WORDS) as Scheme[];

const GLYPHS: Record<Scheme, keyof KitIcons> = {
  system: "schemeSystem",
  light: "schemeLight",
  dark: "schemeDark",
};

function appliedScheme(): Scheme {
  const applied = document.documentElement.getAttribute("data-app-scheme");
  if (applied === "light dark") return "system";
  return applied === "dark" ? "dark" : "light";
}

/** One glyph per scheme in `choices`, the one `<html>` carries pressed, or with `compact` that one alone opening a menu of them; keeps a choice through `chooseScheme`. */
export function SchemePicker(props: { choices?: readonly Scheme[] | undefined; compact?: boolean | undefined }) {
  const icons = useIcons();
  const [chosen, setChosen] = createSignal(appliedScheme());
  const choices = () => props.choices ?? ALL;
  const glyph = (scheme: Scheme) => icons[GLYPHS[scheme]]();
  const choose = (scheme: Scheme) => {
    chooseScheme(scheme);
    setChosen(scheme);
  };
  return (
    <Show
      when={props.compact}
      fallback={
        <div role="group" aria-label="Colour scheme" class="app-scheme-picker">
          <For each={choices()}>
            {(scheme) => (
              <IconButton label={`${WORDS[scheme]} colour scheme`} aria-pressed={chosen() === scheme} onClick={() => choose(scheme)}>
                {glyph(scheme)}
              </IconButton>
            )}
          </For>
        </div>
      }
    >
      <span class="app-scheme-picker app-scheme-picker--compact">
        <Menu aria-label={`Colour scheme: ${WORDS[chosen()]}`} trigger={glyph(chosen())}>
          <For each={choices()}>
            {(scheme) => (
              <MenuItemRadio checked={chosen() === scheme} onSelect={() => choose(scheme)}>
                <span class="app-scheme-picker__glyph" aria-hidden="true">
                  {glyph(scheme)}
                </span>
                {WORDS[scheme]}
              </MenuItemRadio>
            )}
          </For>
        </Menu>
      </span>
    </Show>
  );
}
