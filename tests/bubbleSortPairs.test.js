import assert from "node:assert/strict";
import test from "node:test";
import { bubbleSortPairs } from "../src/visualizers/sorting/bubbleSortPairs.js";

test("shrinks the comparison range after each pass", () => {
    assert.deepEqual([...bubbleSortPairs(4)], [
        { left: 0, right: 1, completesPass: false },
        { left: 1, right: 2, completesPass: false },
        { left: 2, right: 3, completesPass: true },
        { left: 0, right: 1, completesPass: false },
        { left: 1, right: 2, completesPass: true },
        { left: 0, right: 1, completesPass: true },
    ]);
});
