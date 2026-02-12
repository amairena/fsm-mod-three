import { describe, it, expect } from "vitest";
import { InvalidBinaryInputError } from "../src/examples/errors.js";
import { modThree } from "../src/examples/modThree.js";

describe("modThree", () => {
  it("matches the prompt examples", () => {
    expect(modThree("1101")).toBe(1); // 13 % 3 = 1
    expect(modThree("1110")).toBe(2); // 14 % 3 = 2
    expect(modThree("1111")).toBe(0); // 15 % 3 = 0
  });

  it("matches the FSM walkthrough examples", () => {
    expect(modThree("110")).toBe(0);
    expect(modThree("1010")).toBe(1);
  });

  it("handles edge cases", () => {
    expect(modThree("")).toBe(0); // empty input stays at S0
    expect(modThree("0")).toBe(0);
    expect(modThree("1")).toBe(1);
  });

  it("throws on invalid input", () => {
    expect(() => modThree("10a01")).toThrow(InvalidBinaryInputError);
    expect(() => modThree("2")).toThrow(InvalidBinaryInputError);
    expect(() => modThree("01 ")).toThrow(InvalidBinaryInputError);
  });

  it("works for longer inputs (sanity check)", () => {
    // not asserting a specific numeric conversion, just that it runs and returns a valid remainder
    const result = modThree("101010101010101010101010101010101010");
    expect([0, 1, 2]).toContain(result);
  });
});
