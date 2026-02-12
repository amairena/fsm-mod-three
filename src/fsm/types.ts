// Transition function: given a state + input symbol,
// return the next state.
export type TransitionFn<Q extends string, S extends string> = (
  state: Q,
  symbol: S,
) => Q;

// Basic finite automaton definition.
// Q and S are string unions for compile-time safety.
export type Automaton<Q extends string, S extends string> = {
  states: readonly Q[];
  alphabet: readonly S[];
  initial: Q;
  accepting: readonly Q[];
  transition: TransitionFn<Q, S>;
};

// Debug info for a single transition while running the machine.
export type RunStep<Q extends string, S extends string> = {
  index: number;
  state: Q;
  symbol: S;
  next: Q;
};

export type RunResult<Q extends string, S extends string> = {
  finalState: Q;
  steps: readonly RunStep<Q, S>[];
};

// Optional helper for defining transitions declaratively.
export type TransitionTable<Q extends string, S extends string> = Record<
  Q,
  Record<S, Q>
>;
