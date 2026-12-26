// @vitest-environment node
import { expect, test, vi } from "vitest";

const warn = vi.spyOn(console, "warn").mockImplementation(() => {});

test("without a DOM the setup loads and leaves fetch alone", async () => {
  expect(typeof window).toBe("undefined");
  await expect(fetch("not a url")).rejects.toBeInstanceOf(TypeError);
});

test("without a DOM the setup restores no module-scope spy", () => {
  expect(console.warn).toBe(warn);
});
