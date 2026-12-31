import { expect, test, vi } from "vitest";

import { Menu, MenuItem, MenuItemUnavailable } from "../src/index";
import { chooseItem, itemDisabled, mount, openMenu } from "../src/testing";

const setup = () => {
  const chosen = vi.fn();
  mount(() => (
    <>
      <Menu aria-label="Hall actions">
        <MenuItem onSelect={() => chosen("open")}>Open</MenuItem>
        <MenuItem disabled why="the panel is offline" onSelect={() => chosen("test")}>
          Test
        </MenuItem>
        <MenuItemUnavailable>Remove</MenuItemUnavailable>
      </Menu>
      <Menu aria-label="Yard actions" pending>
        <MenuItem onSelect={() => chosen("yard")}>Open</MenuItem>
      </Menu>
    </>
  ));
  return chosen;
};

test("openMenu opens the menu of that name, and chooseItem its item, by its words or a pattern", () => {
  const chosen = setup();
  openMenu("Hall actions");
  chooseItem("Open");
  openMenu(/^hall/i);
  chooseItem(/^op/i);
  expect(chosen.mock.calls).toEqual([["open"], ["open"]]);
});

test("itemDisabled tells an item that cannot be chosen, whose reason is part of its words", () => {
  const chosen = setup();
  openMenu("Hall actions");
  expect([itemDisabled("Open"), itemDisabled("Remove"), itemDisabled(/offline/)]).toEqual([false, true, true]);
  chooseItem(/^Test/);
  expect(chosen).not.toHaveBeenCalled();
});

test("a menu or an item that is not there, or a menu that does not open, throws its name", () => {
  setup();
  expect(() => openMenu("Gate actions")).toThrow('no menu named "Gate actions"');
  expect(() => openMenu("Yard actions")).toThrow('the menu named "Yard actions" did not open');
  expect(() => chooseItem("Open"), "no menu is open").toThrow('no item reading "Open"');
  openMenu("Hall actions");
  expect(() => itemDisabled("Test"), "a string is the item's whole words").toThrow('no item reading "Test"');
});
