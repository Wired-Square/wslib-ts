/**
 * One certificate, rendered — the pieces the Outbound trust screen shows,
 * exported so a product showing a peer's certificate renders it the same way.
 * Two renderings of one shape drift.
 *
 * **Superseded by the box OS that runs products as containers: frozen, fixes
 * only, and removed in a later release, which its migration note will list.**
 */
import type { CertificateView, Peer } from "@wired-square/appliance-types";
import { Notice, day } from "@wired-square/kit";
import { type JSX, Show } from "solid-js";

/** What to read before pinning `peer`, with where its authority would be installed instead. */
export function PinConfirmBody(props: { peer: Peer; authoritiesAt?: JSX.Element }) {
  return (
    <>
      <p>
        Compare the fingerprint with what the host's owner says it should
        be. This appliance will accept exactly this certificate from{" "}
        <strong>{props.peer.host}</strong> and nothing else, until the pin
        is changed — its name and expiry will not be checked.
      </p>
      <Show when={!props.peer.certificate.self_signed}>
        <Notice tone="warn">
          An authority issued this certificate, so it is probably renewed
          on a schedule, and a pin stops working at the next renewal. If
          the authority is your own, install it under {props.authoritiesAt ?? "Trusted authorities"}{" "}
          instead.
        </Notice>
      </Show>
      <CertificateDetails certificate={props.peer.certificate} />
    </>
  );
}

export function CertificateDetails(props: { certificate: CertificateView }) {
  return (
    <dl class="app-details">
      <dt>Subject</dt>
      <dd>{props.certificate.subject}</dd>

      <dt>Issued by</dt>
      <dd>
        {props.certificate.self_signed ? "itself (self-signed)" : props.certificate.issuer}
      </dd>

      <dt>Covers</dt>
      <dd>
        <Show when={props.certificate.sans.length} fallback={<em>no names</em>}>
          {props.certificate.sans.join(", ")}
        </Show>
      </dd>

      <dt>Key</dt>
      <dd>{props.certificate.key}</dd>

      <dt>Valid</dt>
      <dd>
        <Expiry certificate={props.certificate} />
      </dd>

      <dt>SHA-256</dt>
      <dd>
        <Fingerprint of={props.certificate.sha256} />
      </dd>
    </dl>
  );
}

/** The validity window. */
export function Expiry(props: { certificate: CertificateView }) {
  return (
    <>
      {day(props.certificate.not_before)} to {day(props.certificate.not_after)}
    </>
  );
}

/**
 * A fingerprint, in pairs.
 *
 * **Grouped because it is read aloud and compared by eye** against what a
 * browser's certificate viewer shows, which groups it the same way.
 */
export function Fingerprint(props: { of: string }) {
  const grouped = () => (props.of.match(/../g) ?? []).join(":");
  return <code class="app-fingerprint">{grouped()}</code>;
}
