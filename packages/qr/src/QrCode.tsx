import { createMemo } from "solid-js";
import { encode } from "uqr";

export interface QrCodeProps {
  /** What a scanner reads. */
  value: string;
  /** What the code is for, to a screen reader. */
  label: string;
}

const modulePath = (modules: boolean[][]) =>
  modules.flatMap((row, y) => row.map((dark, x) => (dark ? `M${x} ${y}h1v1h-1z` : ""))).join("");

/** A QR code with medium error correction and the four-module quiet zone the standard asks for. */
export function QrCode(props: QrCodeProps) {
  const qr = createMemo(() => encode(props.value, { ecc: "M", border: 4 }));
  return (
    <svg
      class="app-qr-code"
      viewBox={`0 0 ${qr().size} ${qr().size}`}
      role="img"
      aria-label={props.label}
      shape-rendering="crispEdges"
    >
      <path d={modulePath(qr().data)} />
    </svg>
  );
}
