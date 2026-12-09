
import { describe, it, expect } from "vitest";
import { bubbleSort } from "./src/bubble_merge";

describe("bubbleSort", () => {
    it("sorts numbers in ascending order", () => {
        expect(bubbleSort([5, 2, 8, 1, 4])).toEqual([1, 2, 4, 5, 8]);
    });

    it("sorts numbers in descending order", () => {
        expect(bubbleSort([1, 5, 3, 2], false)).toEqual([5, 3, 2, 1]);
    });

    it("handles duplicates", () => {
        expect(bubbleSort([4, 2, 4, 1, 2])).toEqual([1, 2, 2, 4, 4]);
    });

    it("handles negative numbers and decimals", () => {
        expect(bubbleSort([-2.5, 0, 3.7, -1.2])).toEqual([-2.5, -1.2, 0, 3.7]);
    });

    it("handles an empty array", () => {
        expect(bubbleSort([])).toEqual([]);
    });

    it("handles one element", () => {
        expect(bubbleSort([7])).toEqual([7]);
    });
});