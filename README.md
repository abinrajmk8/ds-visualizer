# Data Structures Visualizer

The app animates bubble sort so you can follow adjacent comparisons, swaps,
and completed passes.

## Run locally

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. Select Bubble Sort, generate an array, and start
sorting. Use Speed to change the animation delay and Pause to stop between
animation steps. Change Size to generate a new array.

Blue bars are waiting for comparison, yellow bars are being compared, red
bars are about to swap, and green bars are in their final positions.

## Check changes

```sh
npm test
npm run lint
npm run build
```

The unit tests check the order of adjacent comparisons and where each pass
ends. They run with Node's built-in test runner.
