import { describe, expect, it, vi } from "vitest";

import { keyBy } from "../src/index.js";

describe("keyBy", () => {
  it("indexes values and lets the last duplicate win", () => {
    const values = [
      { id: 1, name: "old" },
      { id: 2, name: "two" },
      { id: 1, name: "new" },
    ];

    expect(keyBy(values, (value) => value.id)).toEqual(
      new Map([
        [1, values[2]],
        [2, values[1]],
      ]),
    );
  });

  it("supports arbitrary keys and selector context", () => {
    const key = {};
    const values = ["value"];
    const selector = vi.fn<
      (value: string, index: number, input: readonly string[]) => object
    >(() => key);

    expect(keyBy(values, selector)).toEqual(new Map([[key, "value"]]));
    expect(selector).toHaveBeenCalledWith("value", 0, values);
  });

  it("returns an empty map for empty input", () => {
    expect(keyBy([], String)).toEqual(new Map());
  });
});
