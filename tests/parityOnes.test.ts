import { describe, it, expect } from "vitest";
import { parityOfOnes } from "../src/examples/parityOnes.js";
import { InvalidBinaryInputError } from "../src/examples/errors.js";

describe("parityOfOnes", () => {
  it("returns EVEN for an even number of 1s", () => {
    expect(parityOfOnes("")).toBe("EVEN");
    expect(parityOfOnes("0")).toBe("EVEN");
    expect(parityOfOnes("11")).toBe("EVEN");
    expect(parityOfOnes("1010")).toBe("EVEN"); // two 1s
  });

  it("returns ODD for an odd number of 1s", () => {
    expect(parityOfOnes("1")).toBe("ODD");
    expect(parityOfOnes("111")).toBe("ODD");
    expect(parityOfOnes("1000")).toBe("ODD"); // one 1
  });

  it("throws on invalid input", () => {
    expect(() => parityOfOnes("10a")).toThrow(InvalidBinaryInputError);
  });
});
