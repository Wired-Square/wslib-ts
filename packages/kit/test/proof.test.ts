import { expect, test, vi } from "vitest";

import { Refusal, createProof } from "../src/index";

const needed = new Error("confirm it is you");
const refused = "Not done: confirm it is you first.";
const setup = () => createProof({ needsProof: (error) => error === needed, refused });

/** An act the server refuses `times` times before it lets it through. */
const guarded = <T,>(times: number, result: T) => {
  const act = vi.fn(async () => result);
  for (let i = 0; i < times; i++) act.mockRejectedValueOnce(needed);
  return act;
};

const prompt = async (proof: ReturnType<typeof setup>) => {
  await vi.waitFor(() => expect(proof.asked()).toBeDefined());
  return proof.asked()!;
};

test("an act that needs no proof runs once, and another failure passes through, with no prompt", async () => {
  const proof = setup();
  const act = guarded(0, "done");
  expect(await proof.proved(act)).toBe("done");
  expect(act).toHaveBeenCalledOnce();
  const other = new Error("other");
  await expect(proof.proved(() => Promise.reject(other))).rejects.toBe(other);
  expect(proof.asked()).toBeUndefined();
});

test("the act is tried again after each confirmation, the prompt closing in between", async () => {
  const proof = setup();
  const act = guarded(2, "done");
  const result = proof.proved(act);
  const first = await prompt(proof);
  first(true);
  expect(proof.asked()).toBeUndefined();
  (await prompt(proof))(true);
  expect(await result).toBe("done");
  expect(act).toHaveBeenCalledTimes(3);
});

test("giving up refuses the act with the caller's sentence, and the next act asks again", async () => {
  const proof = setup();
  const act = guarded(1, "done");
  const result = proof.proved(act);
  (await prompt(proof))(false);
  await expect(result).rejects.toEqual(new Refusal(refused));
  expect(act).toHaveBeenCalledOnce();

  const next = proof.proved(guarded(1, "next"));
  (await prompt(proof))(true);
  expect(await next).toBe("next");
});

test("acts waiting at once share one prompt, and its answer settles every one", async () => {
  const proof = setup();
  const both = Promise.all([proof.proved(guarded(1, "a")), proof.proved(guarded(1, "b"))]);
  (await prompt(proof))(true);
  expect(await both).toEqual(["a", "b"]);

  const abandoned = Promise.allSettled([proof.proved(guarded(1, "a")), proof.proved(guarded(1, "b"))]);
  (await prompt(proof))(false);
  expect((await abandoned).map((settled) => settled.status)).toEqual(["rejected", "rejected"]);
  expect(proof.asked()).toBeUndefined();
});

test("a prompt answered twice does not answer the one after it", async () => {
  const proof = setup();
  const result = proof.proved(guarded(2, "done"));
  const first = await prompt(proof);
  first(true);
  const second = await prompt(proof);
  first(false);
  expect(proof.asked()).toBe(second);
  second(true);
  expect(await result).toBe("done");
});
