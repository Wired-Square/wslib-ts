import { readFileSync } from "node:fs";
import { createSignal } from "solid-js";
import { render } from "solid-js/web";
import { afterEach, expect, test } from "vitest";
import { encode } from "uqr";

import { QrCode } from "../src/index";

let dispose = () => {};
afterEach(() => {
  dispose();
  document.body.replaceChildren();
});

const mount = (view: Parameters<typeof render>[0]) => {
  dispose = render(view, document.body);
  return document.querySelector("svg")!;
};

/** The modules the path draws, as the encoder gives them. */
const drawn = (svg: SVGSVGElement) => {
  const size = Number(svg.getAttribute("viewBox")!.split(" ")[2]);
  const modules = Array.from({ length: size }, () => Array<boolean>(size).fill(false));
  for (const [, x, y] of svg.querySelector("path")!.getAttribute("d")!.matchAll(/M(\d+) (\d+)h1v1h-1z/g)) modules[Number(y)]![Number(x)] = true;
  return modules;
};

test("a QrCode draws its value's modules within a four-module border, named for a screen reader", () => {
  const svg = mount(() => <QrCode value="otpauth://totp/Example?secret=ABC" label="QR code of the key" />);
  expect([svg.getAttribute("role"), svg.getAttribute("aria-label")]).toEqual(["img", "QR code of the key"]);
  const modules = drawn(svg);
  expect(modules).toEqual(encode("otpauth://totp/Example?secret=ABC", { ecc: "M", border: 4 }).data);
  expect(modules.slice(0, 4).flat().some(Boolean), "the quiet zone").toBe(false);
  expect(modules[4]!.slice(4, 11), "the finder pattern's edge").toEqual(Array(7).fill(true));
});

test("a QrCode follows its value, growing with it", () => {
  const [value, setValue] = createSignal("short");
  const svg = mount(() => <QrCode value={value()} label="Link" />);
  const before = drawn(svg);
  setValue("https://example.test/".repeat(8));
  expect(drawn(svg).length).toBeGreaterThan(before.length);
  expect(document.querySelector("svg")).toBe(svg);
});

test("its two colours are the kit's QR tokens", () => {
  const css = readFileSync(`${import.meta.dirname}/../src/qr.css`, "utf8");
  expect([...css.matchAll(/var\((--app-[\w-]+)\)/g)].map(([, token]) => token)).toEqual(["--app-qr-light", "--app-qr-dark"]);
});
