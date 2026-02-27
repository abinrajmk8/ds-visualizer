import { bubbleSortPairs } from "./bubbleSortPairs.js";

export async function animateBubbleSort(values, initialColors, {
    delay,
    waitIfPaused,
    onValues,
    onColors,
}) {
    const array = [...values];
    let colors = [...initialColors];

    function publishColors(nextColors) {
        colors = nextColors;
        onColors(nextColors);
    }

    for (const { left, right, completesPass } of bubbleSortPairs(array.length)) {
        await delay();
        await waitIfPaused();
        const comparing = [...colors];
        comparing[left] = comparing[right] = "yellow";
        publishColors(comparing);

        await delay();
        await waitIfPaused();
        if (array[left] > array[right]) {
            const swapping = [...colors];
            swapping[left] = swapping[right] = "red";
            publishColors(swapping);
            await delay();
            [array[left], array[right]] = [array[right], array[left]];
            onValues([...array]);
        }

        await waitIfPaused();
        const settled = [...colors];
        settled[left] = settled[right] = "blue";
        publishColors(settled);

        if (completesPass) {
            const completed = [...colors];
            completed[right] = "green";
            publishColors(completed);
        }
    }

    if (array.length > 0) {
        const completed = [...colors];
        completed[0] = "green";
        publishColors(completed);
    }
}
