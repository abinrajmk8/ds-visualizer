import assert from "node:assert/strict";
import test from "node:test";
import { animateBubbleSort } from "../src/visualizers/sorting/animateBubbleSort.js";

async function recordAnimation(values, colors = values.map(() => "blue")) {
    const events = [];
    await animateBubbleSort(values, colors, {
        delay: async () => { events.push(["delay"]); },
        waitIfPaused: async () => { events.push(["pause"]); },
        onValues: (snapshot) => events.push(["values", snapshot]),
        onColors: (snapshot) => events.push(["colors", snapshot]),
    });
    return events;
}

test("no updates for empty input", async () => {
    assert.deepEqual(await recordAnimation([]), []);
});

test("a single bar ending green", async () => {
    assert.deepEqual(await recordAnimation([7]), [["colors", ["green"]]]);
});

test("ordered pairs never swapping", async () => {
    const events = await recordAnimation([1, 2]);
    assert.deepEqual(events.filter(([kind]) => kind === "values"), []);
    assert.ok(events.every(([kind, values]) => kind !== "colors" || !values.includes("red")));
});

test("comparison color for adjacent bars", async () => {
    const events = await recordAnimation([1, 2]);
    assert.deepEqual(events[2], ["colors", ["yellow", "yellow"]]);
});
