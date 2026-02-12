import {
  fromTransitionTable,
  run,
  type TransitionTable,
} from "../fsm/index.js";
import { InvalidBinaryInputError } from "./errors.js";

type Q = "EVEN" | "ODD";
type Sigma = "0" | "1";

const table: TransitionTable<Q, Sigma> = {
  EVEN: { "0": "EVEN", "1": "ODD" }, // 1 flips parity
  ODD: { "0": "ODD", "1": "EVEN" },
};

const parityFA = fromTransitionTable<Q, Sigma>({
  states: ["EVEN", "ODD"],
  alphabet: ["0", "1"],
  initial: "EVEN",
  accepting: ["EVEN", "ODD"],
  table,
});

/**
 * Returns "EVEN" if the input has an even number of '1's, else "ODD".
 */
export function parityOfOnes(input: string): Q {
  if (!/^[01]*$/.test(input)) {
    throw new InvalidBinaryInputError();
  }
  const { finalState } = run(parityFA, input as Iterable<Sigma>);
  return finalState;
}
