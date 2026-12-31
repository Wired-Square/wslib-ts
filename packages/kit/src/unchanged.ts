/** `value` as JSON whose keys are always in the same order, so two documents that say the same read the same. */
export function canonicalText(value: unknown): string {
  return JSON.stringify(canonical(value));
}

/**
 * Whether two JSON-shaped documents say the same, whatever their key order:
 * destructuring an entry out and spreading the rest back moves the survivors.
 */
export function unchanged(a: unknown, b: unknown): boolean {
  return canonicalText(a) === canonicalText(b);
}

function canonical(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(canonical);
  if (v === null || typeof v !== "object") return v;
  return Object.fromEntries(
    Object.entries(v)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, x]) => [k, canonical(x)]),
  );
}
