import { batch, createRenderEffect, createRoot, createSignal } from "solid-js";
import { afterEach, expect, expectTypeOf, test } from "vitest";

import { createServerDraft } from "../src/index";
import type { ServerDraftOptions } from "../src/index";

const disposers: (() => void)[] = [];
afterEach(() => disposers.splice(0).forEach((dispose) => dispose()));

const setup = <T,>(seed: T, options?: ServerDraftOptions<T>) =>
  createRoot((dispose) => {
    disposers.push(dispose);
    const [saved, setSaved] = createSignal(seed);
    const [draft, setDraft, dirty, reset] = createServerDraft(saved, options);
    const drafts: T[] = [];
    const dirtied: boolean[] = [];
    createRenderEffect(() => drafts.push(draft()));
    createRenderEffect(() => dirtied.push(dirty()));
    return { answer: (value: T) => setSaved(() => value), draft, setDraft, dirty, reset, drafts, dirtied };
  });

const blank = { name: "", note: "" };
const stored = { name: "Foyer", note: "Ground floor" };
const moved = { name: "Hall", note: "First floor" };

test("an untouched draft follows the server", () => {
  const { answer, draft, dirty } = setup(stored);
  expect([draft(), dirty()]).toEqual([stored, false]);
  answer(moved);
  expect([draft(), dirty()]).toEqual([moved, false]);
});

test("an edited draft keeps its text when the server moves, however often, and stays dirty", () => {
  const { answer, draft, setDraft, dirty } = setup(stored);
  const typing = { ...stored, name: "Foy" };
  setDraft(typing);
  for (const arrived of [moved, blank]) {
    answer(arrived);
    expect([draft(), dirty()]).toEqual([typing, true]);
  }
});

test("a field cleared to blank is an edit", () => {
  const { answer, draft, setDraft } = setup(stored);
  setDraft({ ...stored, note: "" });
  answer(moved);
  expect(draft()).toEqual({ name: "Foyer", note: "" });
});

test("a draft typed back to what the fields were last offered follows the server again", () => {
  const { answer, draft, setDraft } = setup(blank);
  answer(stored);
  setDraft({ ...stored, name: "Foy" });
  setDraft({ ...stored });
  answer(moved);
  expect(draft()).toEqual(moved);
});

test("the first answer after the seed does not wipe what was typed while waiting for it", () => {
  const { answer, draft, setDraft, dirty } = setup(blank);
  setDraft({ ...blank, name: "Foy" });
  answer(stored);
  expect([draft(), dirty()]).toEqual([{ name: "Foy", note: "" }, true]);
});

test("a draft that already says what arrived takes it, so the next answer is followed", () => {
  const { answer, draft, setDraft, dirty } = setup(stored);
  setDraft(moved);
  const landed = { ...moved };
  answer(landed);
  expect(draft()).toBe(landed);
  expect(dirty()).toBe(false);
  answer(stored);
  expect(draft()).toEqual(stored);
});

test("a new but identical object from a refetch changes nothing", () => {
  const { answer, drafts, dirtied } = setup(stored);
  answer({ note: stored.note, name: stored.name });
  expect(drafts).toEqual([stored]);
  expect(drafts[0]).toBe(stored);
  expect(dirtied).toEqual([false]);
});

test("the draft never reads as dirty in passing, as the server moves or a save lands", () => {
  const { answer, setDraft, dirtied } = setup(stored);
  answer(moved);
  expect(dirtied).toEqual([false]);
  setDraft(stored);
  answer({ ...stored });
  expect(dirtied).toEqual([false, true, false]);
});

test("a draft read in the same batch as the answer has already followed it", () => {
  const { answer, draft, setDraft } = setup(stored);
  batch(() => {
    answer(moved);
    expect(draft()).toEqual(moved);
    setDraft((held) => ({ ...held, name: "Hal" }));
  });
  expect(draft()).toEqual({ ...moved, name: "Hal" });
});

test("a reset takes the server's current value whatever was typed", () => {
  const { answer, draft, setDraft, dirty, reset } = setup(stored);
  setDraft({ ...stored, name: "Foy" });
  answer(moved);
  reset();
  expect([draft(), dirty()]).toEqual([moved, false]);
});

test("differs decides what an edit is, so a field it ignores is not kept", () => {
  const { answer, draft, setDraft, dirty } = setup(stored, { differs: (a, b) => a.name !== b.name });
  setDraft({ ...stored, note: "typed" });
  expect(dirty()).toBe(false);
  answer(moved);
  expect(draft()).toEqual(moved);
});

test("per field, the one being edited is kept and the rest follow the server", () => {
  const { answer, draft, setDraft, dirty } = setup(stored, { perField: true });
  setDraft({ ...stored, name: "Foy" });
  answer(moved);
  expect([draft(), dirty()]).toEqual([{ name: "Foy", note: "First floor" }, true]);
  answer({ name: "Foy", note: "Second floor" });
  expect(dirty()).toBe(false);
  answer(stored);
  expect(draft(), "an edit that landed is no longer one").toEqual(stored);
});

test("per field, a field the server leaves out is kept while edited and dropped when not", () => {
  const { answer, draft, setDraft } = setup<{ name: string; note?: string }>({ name: "Foyer" }, { perField: true });
  setDraft({ name: "Foyer", note: "typed" });
  answer({ name: "Hall" });
  expect(draft()).toEqual({ name: "Hall", note: "typed" });
  answer({ name: "Hall", note: "typed" });
  answer({ name: "Hall" });
  expect(draft()).not.toHaveProperty("note");
});

test("per field, the caller's differs decides, and sees each field beside the draft's others", () => {
  interface Input {
    mode: "press" | "hold";
    resting: string;
    note: string;
  }
  const sent = ({ mode, resting }: Input) => (mode === "press" ? `press ${resting}` : mode);
  const { answer, draft, setDraft } = setup<Input>(
    { mode: "hold", resting: "open", note: "" },
    { perField: true, differs: (a, b) => sent(a) !== sent(b) },
  );
  setDraft({ mode: "press", resting: "closed", note: "typed" });
  answer({ mode: "press", resting: "", note: "theirs" });
  expect(draft()).toEqual({ mode: "press", resting: "closed", note: "theirs" });
});

test("per field, an edit that differs says is what arrived takes the server's wording of it", () => {
  const differs = (a: typeof stored, b: typeof stored) => JSON.stringify(a).toLowerCase() !== JSON.stringify(b).toLowerCase();
  const { answer, draft, setDraft } = setup(stored, { perField: true, differs });
  setDraft({ name: "hall", note: "typed" });
  answer(moved);
  expect(draft()).toEqual({ name: "Hall", note: "typed" });
});

test("only an object's draft can be kept per field", () => {
  expectTypeOf<ServerDraftOptions<{ name: string }>["perField"]>().toEqualTypeOf<boolean | undefined>();
  expectTypeOf<ServerDraftOptions<string>["perField"]>().toEqualTypeOf<false | undefined>();
  expectTypeOf<ServerDraftOptions<string[]>["perField"]>().toEqualTypeOf<false | undefined>();
  expectTypeOf<ServerDraftOptions<{ name: string } | undefined>["perField"]>().toEqualTypeOf<false | undefined>();
});
