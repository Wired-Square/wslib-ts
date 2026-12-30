import { Refusal } from "./refusal.js";

/** The WebAuthn creation options as JSON carries them: `lib.dom` narrows these strings, and generated wire types do not. */
export type PasskeyCreationOptions = Omit<
  PublicKeyCredentialCreationOptionsJSON,
  "authenticatorSelection" | "pubKeyCredParams"
> & {
  authenticatorSelection?: {
    authenticatorAttachment?: string;
    requireResidentKey?: boolean;
    residentKey?: string;
    userVerification?: string;
  };
  pubKeyCredParams: { alg: number; type: string }[];
};

/** Whether this page can make and use passkeys, which takes a secure context as well as a browser that has them. */
export function passkeysWork(): boolean {
  return (
    globalThis.isSecureContext === true &&
    typeof PublicKeyCredential !== "undefined" &&
    typeof PublicKeyCredential.parseRequestOptionsFromJSON === "function" &&
    typeof navigator.credentials?.get === "function"
  );
}

/** A browser's own error says only that the person cancelled or no passkey matched, so `refused` stands in for it. */
async function credentialJson(asked: Promise<Credential | null>, refused: string): Promise<PublicKeyCredentialJSON> {
  const credential = (await asked.catch(() => null)) as PublicKeyCredential | null;
  if (!credential) throw new Refusal(refused);
  return credential.toJSON();
}

/** A passkey's answer to a server's challenge, or a `Refusal` saying `refused` when the browser gives none. */
export async function answerWithPasskey(options: PublicKeyCredentialRequestOptionsJSON, refused: string): Promise<PublicKeyCredentialJSON> {
  const publicKey = PublicKeyCredential.parseRequestOptionsFromJSON(options);
  return credentialJson(navigator.credentials.get({ publicKey }), refused);
}

/** A new passkey for a server to register, or a `Refusal` saying `refused` when the browser makes none. */
export async function makePasskey(options: PasskeyCreationOptions, refused: string): Promise<PublicKeyCredentialJSON> {
  const publicKey = PublicKeyCredential.parseCreationOptionsFromJSON(options as PublicKeyCredentialCreationOptionsJSON);
  return credentialJson(navigator.credentials.create({ publicKey }), refused);
}
