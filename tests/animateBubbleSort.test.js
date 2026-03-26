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

test("red bars preceding a swap", async () => {
    const events = await recordAnimation([2, 1]);
    const swap = events.findIndex(([kind]) => kind === "values");
    assert.deepEqual(events[swap - 2], ["colors", ["red", "red"]]);
    assert.deepEqual(events[swap], ["values", [1, 2]]);
});

test("settled bars returning to blue", async () => {
    const events = await recordAnimation([2, 1]);
    const swap = events.findIndex(([kind]) => kind === "values");
    assert.deepEqual(events[swap + 2], ["colors", ["blue", "blue"]]);
});

test("the first completed pass", async () => {
    const events = await recordAnimation([3, 2, 1]);
    const first = events.find(([kind, values]) => kind === "colors" && values.includes("green"));
    assert.deepEqual(first, ["colors", ["blue", "blue", "green"]]);
});

test("sorted suffix colors remaining green", async () => {
    const colors = (await recordAnimation([3, 2, 1])).filter(([kind]) => kind === "colors");
    const marked = colors.findIndex(([, values]) => values[2] === "green");
    assert.ok(marked >= 0);
    assert.ok(colors.slice(marked).every(([, values]) => values[2] === "green"));
});

test("all bars ending green", async () => {
    const events = await recordAnimation([3, 1, 2]);
    assert.deepEqual(events.at(-1), ["colors", ["green", "green", "green"]]);
});

test("descending arrays sorting in order", async () => {
    const events = await recordAnimation([5, 4, 3, 2, 1]);
    assert.deepEqual(events.findLast(([kind]) => kind === "values"), ["values", [1, 2, 3, 4, 5]]);
});

test("equal values avoiding swaps", async () => {
    const events = await recordAnimation([2, 2, 2]);
    assert.equal(events.filter(([kind]) => kind === "values").length, 0);
});

test("duplicate values surviving sorting", async () => {
    const events = await recordAnimation([2, 1, 2, 1]);
    assert.deepEqual(events.findLast(([kind]) => kind === "values"), ["values", [1, 1, 2, 2]]);
});

test("negative values sorting numerically", async () => {
    const events = await recordAnimation([1, -1, 0, -2]);
    assert.deepEqual(events.findLast(([kind]) => kind === "values"), ["values", [-2, -1, 0, 1]]);
});

test("the source array staying intact", async () => {
    const source = Object.freeze([2, 3, 1]);
    await recordAnimation(source);
    assert.deepEqual(source, [2, 3, 1]);
});

test("the source colors staying intact", async () => {
    const colors = Object.freeze(["blue", "blue"]);
    await recordAnimation([2, 1], colors);
    assert.deepEqual(colors, ["blue", "blue"]);
});

test("independent array snapshots", async () => {
    const swaps = (await recordAnimation([3, 2, 1])).filter(([kind]) => kind === "values");
    assert.deepEqual(swaps.map(([, values]) => values), [[2, 3, 1], [2, 1, 3], [1, 2, 3]]);
});

test("independent color snapshots", async () => {
    const colors = (await recordAnimation([2, 1])).filter(([kind]) => kind === "colors");
    assert.deepEqual(colors.map(([, values]) => values), [
        ["yellow", "yellow"], ["red", "red"], ["blue", "blue"], ["blue", "green"], ["green", "green"],
    ]);
});

test("pause checks before revealing comparisons", async () => {
    const events = await recordAnimation([2, 1]);
    assert.deepEqual(events.slice(0, 3), [["delay"], ["pause"], ["colors", ["yellow", "yellow"]]]);
});

test("pause checks before selecting a swap", async () => {
    const events = await recordAnimation([2, 1]);
    assert.deepEqual(events.slice(3, 6), [["delay"], ["pause"], ["colors", ["red", "red"]]]);
});

test("pause checks before settling the pair", async () => {
    const events = await recordAnimation([1, 2]);
    assert.deepEqual(events.slice(3, 7), [["delay"], ["pause"], ["pause"], ["colors", ["blue", "blue"]]]);
});

test("the animation awaiting a paused comparison", async () => {
    let resume;
    const paused = new Promise((resolve) => { resume = resolve; });
    const colors = [];
    const animation = animateBubbleSort([1, 2], ["blue", "blue"], {
        delay: async () => {},
        waitIfPaused: () => paused,
        onValues: () => {},
        onColors: (snapshot) => colors.push(snapshot),
    });
    await Promise.resolve();
    assert.deepEqual(colors, []);
    resume();
    await animation;
    assert.deepEqual(colors.at(-1), ["green", "green"]);
});

test("a rejected delay stopping the animation", async () => {
    const error = new Error("Animation interrupted");
    await assert.rejects(animateBubbleSort([2, 1], ["blue", "blue"], {
        delay: async () => { throw error; },
        waitIfPaused: async () => assert.fail("Unexpected pause"),
        onValues: () => assert.fail("Unexpected swap"),
        onColors: () => assert.fail("Unexpected color update"),
    }), error);
});

test("independent simultaneous animations", async () => {
    const [left, right] = await Promise.all([recordAnimation([2, 1]), recordAnimation([4, 3])]);
    assert.deepEqual(left.find(([kind]) => kind === "values"), ["values", [1, 2]]);
    assert.deepEqual(right.find(([kind]) => kind === "values"), ["values", [3, 4]]);
});
