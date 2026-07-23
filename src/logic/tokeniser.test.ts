import { describe, it, expect } from "vitest";
import { LogicSyntaxError, tokenize } from "./tokeniser";

describe("tokenize", () => {
  it("tokenizes a single variable", () => {
    const result = tokenize("p");
    expect(result).toEqual([
      { type: "VAR", value: "p" },
      { type: "EOF", value: "" },
    ]);
  });

  
    it("throws error for wrong entry", () => {
        expect(() => tokenize("x")).toThrow();
    });


    it("tokenizes a string", () => {
        const result = tokenize ("p ∧ q");
        expect(result).toEqual(
            [{ type: "VAR", value: "p"},
            {type: "AND", value: "∧"},
            { type: "VAR", value: "q"},
            {type: "EOF", value: ""},

            ]
        );
    });
});

