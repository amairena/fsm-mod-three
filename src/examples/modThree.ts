import {
  fromTransitionTable,
  run,
  type TransitionTable,
} from "../fsm/index.js";
import { InvalidBinaryInputError } from "./errors.js";

type State = "S0" | "S1" | "S2";
type Bit = "0" | "1";

// State transitions for mod 3 remainder tracking.
// (Same mapping as the provided diagram/spec.)
const table: TransitionTable<State, Bit> = {
  S0: { "0": "S0", "1": "S1" },
  S1: { "0": "S2", "1": "S0" },
  S2: { "0": "S1", "1": "S2" },
};

const modThreeFA = fromTransitionTable<State, Bit>({
  states: ["S0", "S1", "S2"],
  alphabet: ["0", "1"],
  initial: "S0",
  accepting: ["S0", "S1", "S2"],
  table,
});

export function modThree(input: string): 0 | 1 | 2 {
  if (!/^[01]*$/.test(input)) {
    throw new InvalidBinaryInputError();
  }

  const { finalState } = run(modThreeFA, input as Iterable<Bit>, {
    recordSteps: false,
  });

  if (finalState === "S0") return 0;
  if (finalState === "S1") return 1;
  return 2;
}
