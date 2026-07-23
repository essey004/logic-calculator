import { describe, it, expect } from "vitest";
import { parse } from "./parser";

describe("parse", () => {
  it("parses a single variable", () => {
    const result = parse("p");
    expect(result).toEqual({ kind: "var", name: "p" });
  });

  it("parses a conjunction", () => {
    const result = parse("p ∧ q");
    expect(result).toEqual({
      kind: "and",
      left: { kind: "var", name: "p" },
      right: { kind: "var", name: "q" },
    });
  });

  it("respects precedence: NOT binds tighter than AND", () => {
    
    const result = parse("¬p ∧ q");
    expect(result).toEqual({
      kind: "and",
      left: {
        kind: "not",
        operand: { kind: "var", name: "p" },
      },
      right: { kind: "var", name: "q" },
    });
  });

  it("throws on a missing closing parenthesis", () => {
    expect(() => parse("(p")).toThrow();
  });
});