import { expect, test, vi } from "vitest";

import { Refusal, readPicture } from "../src/index";
import { middleSquare, mostZoom, moved, withoutExif, zoomOf, zoomed } from "../src/square";

const WIDE = { width: 4000, height: 3000 };

test("a picture starts at its middle square", () => {
  expect(middleSquare(WIDE)).toEqual({ x: 500, y: 0, side: 3000 });
  expect(middleSquare({ width: 300, height: 400 })).toEqual({ x: 0, y: 50, side: 300 });
});

test("a square moves by parts of its side, and never past the picture's edge", () => {
  const square = { x: 500, y: 500, side: 1000 };
  expect(moved(WIDE, square, 0.5, -0.25)).toEqual({ x: 1000, y: 250, side: 1000 });
  expect(moved(WIDE, square, 9, 9)).toEqual({ x: 3000, y: 2000, side: 1000 });
  expect(moved(WIDE, square, -9, -9)).toEqual({ x: 0, y: 0, side: 1000 });
});

test("a square zooms about a point, and back out no further than the picture's shorter side", () => {
  const start = middleSquare(WIDE);
  expect(zoomed(WIDE, start, 2)).toEqual({ x: 1250, y: 750, side: 1500 });
  expect(zoomed(WIDE, start, 2, { x: 0, y: 0 })).toEqual({ x: 500, y: 0, side: 1500 });
  expect(zoomed(WIDE, { x: 2500, y: 1500, side: 1500 }, 0.5)).toEqual({ x: 1000, y: 0, side: 3000 });
});

test("the most zoom is five times, less for a small picture, and none for a tiny one", () => {
  expect(zoomOf(WIDE, zoomed(WIDE, middleSquare(WIDE), 99))).toBe(5);
  expect(mostZoom({ width: 256, height: 900 })).toBe(2);
  expect(mostZoom({ width: 100, height: 100 })).toBe(1);
});

test("every EXIF segment comes out of a JPEG, and the rest stays as it was, bytes like one in the scan included", async () => {
  const start = [0xff, 0xd8];
  const exif = [0xff, 0xe1, 0, 4, 1, 2];
  const jfif = [0xff, 0xe0, 0, 3, 7];
  const scan = [0xff, 0xda, 0, 2, 0xff, 0xe1, 0, 4, 9, 0xff, 0xd9];
  const without = withoutExif(new Uint8Array([...start, ...exif, ...jfif, ...exif, ...scan]));
  expect([...new Uint8Array(await without.arrayBuffer())]).toEqual([...start, ...jfif, ...scan]);
  expect(without.type).toBe("image/jpeg");
});

test("readPicture gives the decoded picture, and refuses with a sentence what is not one", async () => {
  const picture = { width: 1, height: 1 };
  const decode = vi.fn().mockResolvedValueOnce(picture).mockRejectedValueOnce(new Error("InvalidStateError"));
  vi.stubGlobal("createImageBitmap", decode);
  try {
    const file = new File(["a photo"], "me.jpg");
    expect(await readPicture(file)).toBe(picture);
    expect(decode).toHaveBeenCalledWith(file);
    await expect(readPicture(file)).rejects.toEqual(
      new Refusal("That file could not be read as a picture. Choose a PNG, JPEG or WebP."),
    );
  } finally {
    vi.unstubAllGlobals();
  }
});
