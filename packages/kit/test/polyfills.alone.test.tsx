import { expect, test, vi } from "vitest";

const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

test("the polyfills alone shim the dialog, the popover and matchMedia", () => {
  const dialog = document.createElement("dialog");
  dialog.showModal();
  expect(dialog.open).toBe(true);
  const panel = document.createElement("div");
  panel.showPopover();
  expect(panel.style.display).toBe("block");
  expect(window.matchMedia("(prefers-reduced-motion: reduce)").matches).toBe(false);
});

test("the polyfills alone restore no module-scope spy", () => {
  expect(console.warn).toBe(warn);
});
