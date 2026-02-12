import type { Automaton } from "./types.ts";

export class AutomatonValidationError extends Error {
  override name = "AutomatonValidationError";

  constructor(message: string) {
    super(message);
  }
}

function includes<T>(arr: readonly T[], value: T): boolean {
  return arr.includes(value);
}

// Basic structural checks for an automaton.
// Fails fast if config is invalid.
export function validateAutomaton<Q extends string, S extends string>(
  a: Automaton<Q, S>,
): void {
  if (a.states.length === 0) {
    throw new AutomatonValidationError(
      "Automaton must have at least one state.",
    );
  }

  if (a.alphabet.length === 0) {
    throw new AutomatonValidationError(
      "Automaton must have a non-empty input alphabet.",
    );
  }

  if (!includes(a.states, a.initial)) {
    throw new AutomatonValidationError(
      `Initial state "${a.initial}" is not included in states.`,
    );
  }

  for (const acc of a.accepting) {
    if (!includes(a.states, acc)) {
      throw new AutomatonValidationError(
        `Accepting state "${acc}" is not included in states.`,
      );
    }
  }

  // Ensure transitions are defined for every (state, symbol)
  // and that they stay within the declared state set.
  for (const state of a.states) {
    for (const symbol of a.alphabet) {
      let next: Q;
      try {
        next = a.transition(state, symbol);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        throw new AutomatonValidationError(
          `Transition for (${state}, ${symbol}) failed: ${msg}`,
        );
      }

      if (!includes(a.states, next)) {
        throw new AutomatonValidationError(
          `Transition for (${state}, ${symbol}) returned unknown state "${next}".`,
        );
      }
    }
  }
}
