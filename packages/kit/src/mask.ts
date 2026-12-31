const HIDDEN = "•".repeat(6);

/**
 * `value` with only `edges` characters left at each end. The mask is as wide whatever the value's length, and
 * a value too short to hide anything between its ends is hidden whole.
 */
export function maskPartial(value: string, edges = 2): string {
  if (edges === 0 || value.length <= edges * 2) return "•".repeat(edges * 2) + HIDDEN;
  return value.slice(0, edges) + HIDDEN + value.slice(-edges);
}
