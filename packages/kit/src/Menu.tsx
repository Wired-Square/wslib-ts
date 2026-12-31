import { Show, createContext, createEffect, createSignal, createUniqueId, onCleanup, useContext } from "solid-js";
import type { JSX } from "solid-js";

import { cx } from "@wired-square/kit/core";
import type { ButtonTone } from "./Button";
import { useIcons } from "./icons";
import { arrowTo } from "./keys";
import { pinTo, scrollMoves } from "./Popover";

interface MenuScope {
  close: () => void;
  describe: (id: string) => () => void;
}

const MenuScope = createContext<MenuScope>({ close: () => {}, describe: () => () => {} });

const ITEM = "[role^=menuitem]";

export interface MenuProps {
  /** "Actions for admin". */
  "aria-label": string;
  /**
   * Opens nothing while true. Said with `aria-disabled`, not `disabled`: a
   * focused button that becomes disabled loses its focus for good.
   */
  pending?: boolean | undefined;
  /** The button's face; `aria-label` must still contain its words. */
  trigger?: JSX.Element;
  /** Draws `IconSet`'s chevron after the face, out of the accessible name. */
  chevron?: boolean | undefined;
  /** The trigger's; `plain` by default. */
  tone?: ButtonTone | undefined;
  /** The trigger's edge the panel lines up with; `end` by default. */
  align?: "start" | "end" | undefined;
  children: JSX.Element;
}

/**
 * Actions behind one button, on the `popover` attribute: light dismiss and the
 * top layer come from the platform. The trigger is the panel's
 * `popovertarget`, so the platform knows not to light-dismiss on its own press.
 * Items are built when the menu opens, not at mount.
 */
export function Menu(props: MenuProps) {
  const icons = useIcons();
  const id = createUniqueId();
  let trigger!: HTMLButtonElement;
  let panel!: HTMLDivElement;
  const [open, setOpen] = createSignal(false);
  const [notices, setNotices] = createSignal<string[]>([]);
  const describe = (notice: string) => {
    setNotices((ids) => [...ids, notice]);
    return () => setNotices((ids) => ids.filter((id) => id !== notice));
  };
  const tone = () => props.tone ?? "plain";

  const items = () => [...panel.querySelectorAll<HTMLElement>(ITEM)];
  // Focus would otherwise fall to the body, or to a dialog around the menu.
  const dismiss = () => {
    panel.hidePopover();
    trigger.focus({ preventScroll: true });
  };

  // Hidden since `beforetoggle`, so nothing paints at the last open's place.
  const place = () => {
    pinTo(trigger, panel, { align: props.align ?? "end", matchWidth: false });
    panel.style.visibility = "";
    const first = (selector: string) => panel.querySelector<HTMLElement>(selector);
    const chosen = first(`${ITEM}[aria-current="page"]`) ?? first('[role=menuitemradio][aria-checked="true"]');
    (chosen ?? first(ITEM))?.focus({ preventScroll: true });
  };

  // A fixed panel does not follow the row it was read from.
  createEffect(() => {
    if (!open()) return;
    const scrolled = (e: Event) => scrollMoves(e, trigger) && dismiss();
    window.addEventListener("scroll", scrolled, { capture: true, passive: true });
    window.addEventListener("resize", dismiss);
    onCleanup(() => {
      window.removeEventListener("scroll", scrolled, { capture: true });
      window.removeEventListener("resize", dismiss);
    });
  });

  // Not `focusout`: Safari does not focus a button on mousedown, so focus
  // leaves for nowhere before the click on an item lands.
  const navigate = (e: KeyboardEvent) => {
    if (e.key === "Tab") {
      dismiss();
      return;
    }
    // Default prevented as well: a modal dialog's cancel is Escape's default action.
    if (e.key === "Escape") {
      e.preventDefault();
      e.stopPropagation();
      dismiss();
      return;
    }
    const all = items();
    const to = arrowTo(e.key, all.indexOf(document.activeElement as HTMLElement), all.length, "ArrowDown");
    if (to === undefined) return;
    e.preventDefault();
    all[to]?.focus();
  };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        class={cx("app-btn", tone() !== "default" && `app-btn--${tone()}`, "app-menu__trigger")}
        popovertarget={id}
        aria-label={props["aria-label"]}
        aria-haspopup="menu"
        aria-expanded={open()}
        aria-disabled={props.pending || undefined}
        onKeyDown={(e) => {
          if (e.key !== "ArrowDown") return;
          e.preventDefault();
          panel.showPopover();
        }}
      >
        {props.trigger ?? icons.more()}
        <Show when={props.chevron}>
          <span class="app-menu__chevron" aria-hidden="true">
            {icons.chevron()}
          </span>
        </Show>
      </button>
      <div
        ref={panel}
        id={id}
        popover="auto"
        role="menu"
        aria-label={props["aria-label"]}
        aria-describedby={notices().join(" ") || undefined}
        class="app-menu"
        onKeyDown={navigate}
        onBeforeToggle={(e) => {
          if (e.newState !== "open") return;
          if (props.pending) {
            e.preventDefault();
            return;
          }
          panel.style.visibility = "hidden";
        }}
        onToggle={(e) => {
          setOpen(e.newState === "open");
          if (open()) place();
        }}
      >
        <MenuScope.Provider value={{ close: dismiss, describe }}>
          <Show when={open()}>{props.children}</Show>
        </MenuScope.Provider>
      </div>
    </>
  );
}

export interface MenuItemProps {
  onSelect: () => void;
  /** An irreversible act, in `--app-alert`. */
  danger?: boolean | undefined;
  /** Greyed and inert; `why` says why. */
  disabled?: boolean | undefined;
  /** Shown under the label while `disabled`. */
  why?: string | null | undefined;
  /** Where the caller already is: `aria-current="page"`, drawn as a selected option. */
  current?: boolean | undefined;
  children: JSX.Element;
}

interface ItemProps extends MenuItemProps {
  role?: "menuitemcheckbox" | "menuitemradio";
  checked?: boolean;
}

function Item(props: ItemProps) {
  const { close } = useContext(MenuScope);
  return (
    <button
      type="button"
      role={props.role ?? "menuitem"}
      class={cx("app-menu__item", props.danger && "app-menu__item--danger")}
      aria-disabled={props.disabled || undefined}
      aria-current={props.current ? "page" : undefined}
      aria-checked={props.checked}
      onClick={(e) => {
        if (props.disabled) return;
        // WebKit does not focus a clicked button, so the arrows would act on the body.
        if (props.role === "menuitemcheckbox") e.currentTarget.focus({ preventScroll: true });
        // Closed first, so a dialog opened from an item is not fighting a popover for the top layer.
        else close();
        props.onSelect();
      }}
    >
      {props.children}
      <Show when={props.disabled && props.why}>{(why) => <small class="app-menu__why">{why()}</small>}</Show>
    </button>
  );
}

export const MenuItem: (props: MenuItemProps) => JSX.Element = Item;

export interface MenuItemCheckProps extends Pick<MenuItemProps, "onSelect" | "disabled" | "children"> {
  /** Drawn as `IconSet`'s check before the label. */
  checked: boolean;
}

function Checkable(props: MenuItemCheckProps & Required<Pick<ItemProps, "role">>) {
  const icons = useIcons();
  return (
    <Item {...props}>
      <span class="app-menu__check" aria-hidden="true">
        <Show when={props.checked}>{icons.check()}</Show>
      </span>
      {props.children}
    </Item>
  );
}

/** A setting the item turns on or off, leaving the menu open; the caller flips `checked` in `onSelect`. */
export function MenuItemCheckbox(props: MenuItemCheckProps) {
  return <Checkable {...props} role="menuitemcheckbox" />;
}

/** One of the menu's choices of which only one is `checked`. */
export function MenuItemRadio(props: MenuItemCheckProps) {
  return <Checkable {...props} role="menuitemradio" />;
}

export interface MenuItemUnavailableProps {
  /** Shown after the label; without one the item is only greyed. */
  why?: string | null | undefined;
  children: JSX.Element;
}

/** Focusable, so a keyboard user reaches its reason; choosing it does nothing. */
export function MenuItemUnavailable(props: MenuItemUnavailableProps) {
  return (
    <button type="button" role="menuitem" class="app-menu__item" aria-disabled="true">
      {props.children}
      <Show when={props.why}>{(why) => <> <small>— {why()}</small></>}</Show>
    </button>
  );
}

/** A line between groups of items, passed over by the keys. */
export function MenuSeparator() {
  return <hr class="app-menu__separator" />;
}

export interface MenuNoticeProps {
  children: JSX.Element;
}

/** A sentence that is not an item, such as why the items below are limited; read as the menu's description. */
export function MenuNotice(props: MenuNoticeProps) {
  const id = createUniqueId();
  onCleanup(useContext(MenuScope).describe(id));
  return (
    <div id={id} role="none" class="app-menu__notice">
      {props.children}
    </div>
  );
}
