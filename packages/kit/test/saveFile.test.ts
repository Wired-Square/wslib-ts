import { afterEach, expect, test, vi } from "vitest";

import { saveFile } from "@wired-square/kit/core";

afterEach(() => vi.unstubAllGlobals());

test("saveFile downloads the content under its name, and lets go of it well after the click", async () => {
  vi.useFakeTimers();
  const createObjectURL = vi.fn((_blob: Blob) => "blob:made");
  const revokeObjectURL = vi.fn();
  vi.stubGlobal("URL", { createObjectURL, revokeObjectURL });
  const clicked: string[][] = [];
  vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function (this: HTMLAnchorElement) {
    clicked.push([this.href, this.download]);
  });

  saveFile("rows.csv", "a,b\n", "text/csv");

  expect(clicked).toEqual([["blob:made", "rows.csv"]]);
  const blob = createObjectURL.mock.calls[0]![0];
  expect([blob.type, blob.size]).toEqual(["text/csv", 4]);
  vi.advanceTimersByTime(10_000);
  expect(revokeObjectURL).not.toHaveBeenCalled();
  vi.advanceTimersByTime(60_000);
  expect(revokeObjectURL).toHaveBeenCalledExactlyOnceWith("blob:made");
});
