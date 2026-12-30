import { afterEach, beforeEach, expect, expectTypeOf, test, vi } from "vitest";

import { Refusal, answerWithPasskey, makePasskey, passkeysWork } from "@wired-square/kit/core";

const credential = { toJSON: () => ({ id: "made" }) };
const get = vi.fn();
const create = vi.fn();

beforeEach(() => {
  get.mockReset().mockResolvedValue(credential);
  create.mockReset().mockResolvedValue(credential);
  vi.stubGlobal("isSecureContext", true);
  vi.stubGlobal("navigator", { credentials: { get, create } });
  vi.stubGlobal("PublicKeyCredential", {
    parseRequestOptionsFromJSON: (options: object) => ({ parsed: options }),
    parseCreationOptionsFromJSON: (options: object) => ({ parsed: options }),
  });
});
afterEach(() => vi.unstubAllGlobals());

const request = { challenge: "YQ", rpId: "example.test", timeout: 60_000, allowCredentials: [{ type: "public-key", id: "YQ" }], userVerification: "required" };

/** As a generator writes it: every WebAuthn enumeration a plain string. */
const creation: {
  challenge: string;
  rp: { id: string; name: string };
  user: { id: string; name: string; displayName: string };
  pubKeyCredParams: { type: string; alg: number }[];
  timeout: number;
  excludeCredentials: { type: string; id: string }[];
  authenticatorSelection: { residentKey: string; requireResidentKey: boolean; userVerification: string };
  attestation: string;
} = {
  challenge: "YQ",
  rp: { id: "example.test", name: "Example" },
  user: { id: "YQ", name: "ada", displayName: "Ada" },
  pubKeyCredParams: [{ type: "public-key", alg: -7 }],
  timeout: 60_000,
  excludeCredentials: [],
  authenticatorSelection: { residentKey: "required", requireResidentKey: true, userVerification: "required" },
  attestation: "none",
};

test("passkeys work only in a secure context, in a browser that parses their JSON", () => {
  expect(passkeysWork()).toBe(true);
  vi.stubGlobal("isSecureContext", false);
  expect(passkeysWork()).toBe(false);
  vi.stubGlobal("isSecureContext", true);
  vi.stubGlobal("PublicKeyCredential", {});
  expect(passkeysWork()).toBe(false);
  vi.stubGlobal("PublicKeyCredential", undefined);
  expect(passkeysWork()).toBe(false);
});

test("a server's options are parsed for the browser, and its credential comes back as JSON", async () => {
  expect(await answerWithPasskey(request, "none used")).toEqual({ id: "made" });
  expect(get).toHaveBeenCalledWith({ publicKey: { parsed: request } });
  expect(await makePasskey(creation, "none made")).toEqual({ id: "made" });
  expect(create).toHaveBeenCalledWith({ publicKey: { parsed: creation } });
});

test("lib.dom's own option types fit too", () => {
  expectTypeOf<PublicKeyCredentialRequestOptionsJSON>().toExtend<Parameters<typeof answerWithPasskey>[0]>();
  expectTypeOf<PublicKeyCredentialCreationOptionsJSON>().toExtend<Parameters<typeof makePasskey>[0]>();
});

test("a browser that gives no credential, or an error of its own, is the caller's Refusal", async () => {
  get.mockResolvedValue(null);
  create.mockRejectedValue(new DOMException("timed out", "NotAllowedError"));
  await expect(answerWithPasskey(request, "none used")).rejects.toEqual(new Refusal("none used"));
  await expect(makePasskey(creation, "none made")).rejects.toEqual(new Refusal("none made"));
});

test("options the browser cannot parse reject with its own error, not the Refusal", async () => {
  vi.stubGlobal("PublicKeyCredential", {
    parseRequestOptionsFromJSON: () => {
      throw new TypeError("bad challenge");
    },
  });
  await expect(answerWithPasskey(request, "none used")).rejects.toBeInstanceOf(TypeError);
  expect(get).not.toHaveBeenCalled();
});
