import { createSignal, onCleanup } from "solid-js";

interface Clock {
  now: () => number;
  tick: () => void;
  stop: () => void;
  readers: number;
}

const clocks = new Map<number, Clock>();

function startClock(intervalMs: number): Clock {
  const [now, setNow] = createSignal(Date.now());
  let timer: ReturnType<typeof setInterval> | undefined;
  const tick = () => void setNow(Date.now());
  const follow = () => {
    clearInterval(timer);
    if (document.hidden) return;
    tick();
    timer = setInterval(tick, intervalMs);
  };
  follow();
  document.addEventListener("visibilitychange", follow);
  const stop = () => {
    clearInterval(timer);
    document.removeEventListener("visibilitychange", follow);
  };
  return { now, tick, stop, readers: 0 };
}

/**
 * The time in epoch milliseconds, read again every `intervalMs` while the page is visible. Every caller with the same
 * interval shares one clock, so two ages of the same moment always read the same.
 */
export function useNow(intervalMs: number): () => number {
  const running = clocks.get(intervalMs);
  running?.tick();
  const clock = running ?? startClock(intervalMs);
  clocks.set(intervalMs, clock);
  clock.readers += 1;
  onCleanup(() => {
    clock.readers -= 1;
    if (clock.readers > 0) return;
    clock.stop();
    clocks.delete(intervalMs);
  });
  return clock.now;
}
