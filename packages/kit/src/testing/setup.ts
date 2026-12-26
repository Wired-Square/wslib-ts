/**
 * A vitest `setupFiles` entry: the polyfills, no network, and everything mounted
 * taken down after each test; nothing in a test file without a DOM.
 */
import { afterEach, vi } from "vitest";

import "./polyfills";
import { unmountAll } from "./mount";

if (typeof window !== "undefined") {
  globalThis.fetch = () => Promise.reject(new Error("no network in tests"));

  afterEach(() => {
    unmountAll();
    vi.restoreAllMocks();
    vi.useRealTimers();
  });
}
