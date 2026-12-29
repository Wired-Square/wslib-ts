import { Refusal } from "@wired-square/kit/core";

const APP1 = 0xe1;
const START_OF_SCAN = 0xda;

/** The fewest of the picture's own pixels worth filling the square with. */
const LEAST_SIDE = 128;
const MOST_ZOOM = 5;

export interface Point {
  x: number;
  y: number;
}
export interface Size {
  width: number;
  height: number;
}
/** A square of a picture, in the picture's own pixels. */
export interface Square extends Point {
  side: number;
}

const between = (least: number, value: number, most: number) => Math.min(Math.max(value, least), most);
const shortest = ({ width, height }: Size) => Math.min(width, height);

export function middleSquare(of: Size): Square {
  const side = shortest(of);
  return { x: (of.width - side) / 2, y: (of.height - side) / 2, side };
}

export const zoomOf = (of: Size, square: Square) => shortest(of) / square.side;
export const mostZoom = (of: Size) => between(1, shortest(of) / LEAST_SIDE, MOST_ZOOM);

/** `dx` and `dy` are parts of the square's side. */
export function moved(of: Size, { x, y, side }: Square, dx: number, dy: number): Square {
  return {
    x: between(0, x + dx * side, of.width - side),
    y: between(0, y + dy * side, of.height - side),
    side,
  };
}

/** Keeps what is at `at`, in parts of the side, where it is. */
export function zoomed(of: Size, square: Square, zoom: number, at: Point = { x: 0.5, y: 0.5 }): Square {
  const side = shortest(of) / between(1, zoom, mostZoom(of));
  const grown = square.side - side;
  return moved(of, { x: square.x + grown * at.x, y: square.y + grown * at.y, side }, 0, 0);
}

/** Safari writes an EXIF segment of its own into the JPEG a canvas gives. */
export function withoutExif(jpeg: Uint8Array<ArrayBuffer>): Blob {
  const kept = [jpeg.subarray(0, 2)];
  let at = 2;
  while (at + 4 <= jpeg.length && jpeg[at + 1] !== START_OF_SCAN) {
    const end = at + 2 + jpeg[at + 2]! * 256 + jpeg[at + 3]!;
    if (jpeg[at + 1] !== APP1) kept.push(jpeg.subarray(at, end));
    at = end;
  }
  return new Blob([...kept, jpeg.subarray(at)], { type: "image/jpeg" });
}

/** The picture in `file`, upright, for `PlacePicture`; refuses a file the browser cannot read as one. */
export const readPicture = (file: Blob): Promise<ImageBitmap> =>
  createImageBitmap(file).catch(() => {
    throw new Refusal("That file could not be read as a picture. Choose a PNG, JPEG or WebP.");
  });

/** Fills `canvas` with a part of the picture over `background`; false where the browser gives no context. */
export function paint(canvas: HTMLCanvasElement, picture: ImageBitmap, background: string, from: Point & Size, to: Size) {
  canvas.width = to.width;
  canvas.height = to.height;
  const context = canvas.getContext("2d");
  if (!context) return false;
  context.imageSmoothingQuality = "high";
  context.fillStyle = background;
  context.fillRect(0, 0, to.width, to.height);
  context.drawImage(picture, from.x, from.y, from.width, from.height, 0, 0, to.width, to.height);
  return true;
}

/** The square drawn afresh, at most `size` a side, which leaves behind all else the file carried. */
export async function redrawnSquare(picture: ImageBitmap, { x, y, side }: Square, size: number, background: string) {
  const drawn = Math.round(Math.min(side, size));
  const canvas = document.createElement("canvas");
  const blob =
    paint(canvas, picture, background, { x, y, width: side, height: side }, { width: drawn, height: drawn }) &&
    (await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.9)));
  if (!blob) throw new Refusal("That picture could not be redrawn. Try another.");
  return withoutExif(new Uint8Array(await blob.arrayBuffer()));
}
