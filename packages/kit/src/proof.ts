import { createSignal } from "solid-js";
import { Refusal } from "@wired-square/kit/core";

export interface ProofOptions {
  /** Whether `error` is the server asking the person to confirm it is them. */
  needsProof: (error: unknown) => boolean;
  /** The sentence of the `Refusal` thrown when they give up. */
  refused: string;
}

/** The open prompt's answer: `true` once the person has confirmed it is them, `false` if they gave up. */
export type ProofAnswer = (proved: boolean) => void;

export interface Proof {
  /** `act`, tried again each time the person confirms it is them after the server asked them to. */
  proved: <T>(act: () => Promise<T>) => Promise<T>;
  /** Defined while a prompt should be open. */
  asked: () => ProofAnswer | undefined;
}

/** Acts that wait at once share one prompt, whose answer settles them all: a proof is of the person, not of the act. */
export function createProof(options: ProofOptions): Proof {
  const [asked, setAsked] = createSignal<ProofAnswer>();
  let waiting: Promise<boolean> | undefined;

  const ask = () =>
    (waiting ??= new Promise<boolean>((resolve) => {
      const answer: ProofAnswer = (proved) => {
        // An answer kept past its own prompt must not close the next one.
        if (asked() !== answer) return;
        waiting = undefined;
        setAsked(undefined);
        resolve(proved);
      };
      setAsked(() => answer);
    }));

  const proved = async <T,>(act: () => Promise<T>): Promise<T> => {
    for (;;) {
      try {
        return await act();
      } catch (error) {
        if (!options.needsProof(error)) throw error;
      }
      if (!(await ask())) throw new Refusal(options.refused);
    }
  };

  return { proved, asked };
}
