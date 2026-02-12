import { describe, it, expect } from "vitest";
import { accepts, fromTransitionTable, run } from "../src/fsm/fsm.js";
import {
  validateAutomaton,
  AutomatonValidationError,
} from "../src/fsm/validate.js";

describe("FSM library", () => {
  type Q = "A" | "B";
  type S = "0" | "1";

  const table = {
    A: { "0": "A", "1": "B" },
    B: { "0": "A", "1": "B" },
  } as const;

  const automaton = fromTransitionTable<Q, S>({
    states: ["A", "B"],
    alphabet: ["0", "1"],
    initial: "A",
    accepting: ["B"],
    table,
  });

  it("runs and returns correct final state", () => {
    const result = run(automaton, ["1", "1", "0"]);
    expect(result.finalState).toBe("A");
  });

  it("accepts returns true only for accepting states", () => {
    expect(accepts(automaton, ["1"])).toBe(true); // A -> B
    expect(accepts(automaton, ["0"])).toBe(false); // A -> A
  });

  it("throws on invalid symbol", () => {
    expect(() => run(automaton, ["2" as S])).toThrow();
  });

  it("validateAutomaton throws for bad initial state", () => {
    const bad = {
      ...automaton,
      initial: "Z" as Q,
    };

    expect(() => validateAutomaton(bad)).toThrow(AutomatonValidationError);
  });

  it("validateAutomaton throws if transition returns unknown state", () => {
    const badTable = {
      A: { "0": "A", "1": "Z" }, // invalid state
      B: { "0": "A", "1": "B" },
    } as any;

    const badAutomaton = fromTransitionTable({
      states: ["A", "B"],
      alphabet: ["0", "1"],
      initial: "A",
      accepting: ["B"],
      table: badTable,
    });

    expect(() => validateAutomaton(badAutomaton)).toThrow(
      AutomatonValidationError,
    );
  });
});
