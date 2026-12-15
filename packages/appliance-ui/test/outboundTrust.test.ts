import assert from "node:assert/strict";
import { test } from "node:test";
import type { Peer, TrustedCa, TrustedCert } from "@wired-square/appliance-types";
import type { JSX } from "solid-js";

import { load, mount, textOf, within } from "./mount.ts";
import type { Element } from "./universal.ts";

const SHA = "ab".repeat(32);
const LATER = "2099-01-01T00:00:00Z";
const ADDED = { not_before: "2026-01-01T00:00:00Z", not_after: LATER, added_at: "2026-10-01T00:00:00Z", added_by: "admin" };
const CA: TrustedCa = { sha256: SHA, subject: "CN=Site Root", pem: "", ...ADDED };
const PIN: TrustedCert = { host: "10.0.50.198", sha256: SHA, subject: "CN=meter", issuer: "CN=meter", ...ADDED };

const screens = () => load<typeof import("../src/screens/index.ts")>("/src/screens/index.ts");

/** `screen` with the authorities and pins answered as `cas` and `pins`, and the paths it read. */
async function trust(screen: () => JSX.Element, cas: TrustedCa[] = [], pins: TrustedCert[] = []) {
  const { root, asked } = await mount(screen, (path) =>
    path === "/api/tls/cas" ? Response.json(cas) : path === "/api/tls/pins" ? Response.json(pins) : undefined,
  );
  return { root, read: asked.map((a) => a.path) };
}

const nothingYetLabels = (root: Element) =>
  [...within(root)].filter((n) => n.props.class === "app-nothing-yet__label").map(textOf);

test("TrustedAuthorities is the authorities alone, an empty list a NothingYet under its blurb", async () => {
  const { TrustedAuthorities } = await screens();
  const { root, read } = await trust(() => TrustedAuthorities());
  assert.deepEqual(read, ["/api/tls/cas"]);
  assert.deepEqual(nothingYetLabels(root), ["No authorities yet"]);
  assert.match(textOf(root), /Install your site's authority once/);
  assert.doesNotMatch(textOf(root), /No authority is installed|Pinned certificates/);
});

test("PinnedCertificates is the pins alone, an empty list a NothingYet under its blurb", async () => {
  const { PinnedCertificates } = await screens();
  const { root, read } = await trust(() => PinnedCertificates());
  assert.deepEqual(read, ["/api/tls/pins"]);
  assert.deepEqual(nothingYetLabels(root), ["Nothing pinned yet"]);
  assert.match(textOf(root), /for equipment whose certificate nobody signed/);
  assert.doesNotMatch(textOf(root), /Nothing is pinned|Trusted authorities/);
});

test("OutboundTrust is both lists, and a list with rows shows them in place of its picture", async () => {
  const { OutboundTrust } = await screens();
  const { root, read } = await trust(() => OutboundTrust(), [CA]);
  assert.deepEqual(read.sort(), ["/api/tls/cas", "/api/tls/pins"]);
  assert.deepEqual(nothingYetLabels(root), ["Nothing pinned yet"]);
  assert.match(textOf(root), /Trusted authorities.*CN=Site Root.*Pinned certificates/);

  const pinned = await trust(() => OutboundTrust(), [], [PIN]);
  assert.deepEqual(nothingYetLabels(pinned.root), ["No authorities yet"]);
  assert.match(textOf(pinned.root), /10\.0\.50\.198/);
});

const PEER: Peer = {
  host: "10.0.50.198",
  port: 443,
  certificate: {
    subject: "CN=meter",
    issuer: "CN=Site Root",
    sans: ["10.0.50.198"],
    not_before: ADDED.not_before,
    not_after: LATER,
    sha256: SHA,
    key: "EC P-256",
    self_signed: false,
  },
};

const pinBody = async (props: { peer: Peer; authoritiesAt?: JSX.Element }) => {
  const { PinConfirmBody } = await screens();
  const { root } = await mount(() => PinConfirmBody(props), () => undefined);
  return textOf(root);
};

test("PinConfirmBody names the host and puts an issued certificate's authority under Trusted authorities", async () => {
  const text = await pinBody({ peer: PEER });
  assert.match(text, /accept exactly this certificate from 10\.0\.50\.198 and nothing else/);
  assert.match(text, /install it under Trusted authorities instead/);
  assert.match(text, /CN=Site Root/);
});

test("PinConfirmBody says where authorities are installed when given authoritiesAt", async () => {
  const text = await pinBody({ peer: PEER, authoritiesAt: "Settings, Trust" });
  assert.match(text, /install it under Settings, Trust instead/);
});

test("PinConfirmBody gives no renewal warning for a self-signed certificate", async () => {
  const text = await pinBody({ peer: { ...PEER, certificate: { ...PEER.certificate, self_signed: true } } });
  assert.doesNotMatch(text, /renewal|install it under/);
  assert.match(text, /itself \(self-signed\)/);
});
