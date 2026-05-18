import { describe, it, expect } from "vitest";
import { AscendingSort, DescendingSort, Sorter } from "./strategy.js";

describe("Strategy (Sorter)", () => {
  it("sorts ascending", () => {
    const sorter = new Sorter(new AscendingSort());
    expect(sorter.sort([3, 1, 2])).toEqual([1, 2, 3]);
  });

  it("swaps strategy at runtime", () => {
    const sorter = new Sorter<number>(new AscendingSort());
    expect(sorter.sort([3, 1, 2])).toEqual([1, 2, 3]);
    sorter.setStrategy(new DescendingSort());
    expect(sorter.sort([3, 1, 2])).toEqual([3, 2, 1]);
  });
});
