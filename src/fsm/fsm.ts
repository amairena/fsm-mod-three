import type {
  Automaton,
  RunResult,
  RunStep,
  TransitionTable,
} from "./types.js";
import { validateAutomaton } from "./validate.js";

export type RunOptions = {
  validate?: boolean;
  recordSteps?: boolean;
};

// Build an Automaton from a transition table.
export function fromTransitionTable<
  Q extends string,
  S extends string,
>(config: {
  states: readonly Q[];
  alphabet: readonly S[];
  initial: Q;
  accepting: readonly Q[];
  table: TransitionTable<Q, S>;
}): Automaton<Q, S> {
  const { states, alphabet, initial, accepting, table } = config;

  const transition = (state: Q, symbol: S): Q => {
    const next = table[state]?.[symbol];
    if (!next) {
      throw new Error(`Missing transition for (${state}, ${symbol})`);
    }
    return next;
  };

  return { states, alphabet, initial, accepting, transition };
}

// Run the machine over the given input.
export function run<Q extends string, S extends string>(
  a: Automaton<Q, S>,
  input: Iterable<S>,
  options: RunOptions = {},
): RunResult<Q, S> {
  const { validate = true, recordSteps = true } = options;

  if (validate) {
    validateAutomaton(a);
  }

  let current = a.initial;
  const steps: RunStep<Q, S>[] = [];

  let index = 0;
  for (const symbol of input) {
    if (!a.alphabet.includes(symbol)) {
      throw new Error(`Invalid symbol "${symbol}"`);
    }

    const next = a.transition(current, symbol);

    if (recordSteps) {
      steps.push({ index, state: current, symbol, next });
    }

    current = next;
    index++;
  }

  return { finalState: current, steps };
}

// Convenience helper.
export function accepts<Q extends string, S extends string>(
  a: Automaton<Q, S>,
  input: Iterable<S>,
): boolean {
  const { finalState } = run(a, input, { recordSteps: false });
  return a.accepting.includes(finalState);
}
