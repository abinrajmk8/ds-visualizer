export function* bubbleSortPairs(length) {
    for (let end = length - 1; end > 0; end--) {
        for (let left = 0; left < end; left++) {
            const right = left + 1;
            yield { left, right, completesPass: right === end };
        }
    }
}
