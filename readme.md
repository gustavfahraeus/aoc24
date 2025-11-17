# Advent of Code 2024 - gustavfahraeus

My working directory when solving [Advent of Code 2024](https://adventofcode.com/2024).

Currently solving these in JavaScript, with a hint of TypeScript because everyone loves types.

## Structure

```
resolved/     - Completed solutions
unresolved/   - Work in progress
aocHelper.ts  - Shared utilities (file reading, matrix operations, etc.)
```

## Running Solutions

```bash
# Install dependencies
npm install

# Run all completed solutions
node runAll.js

# Run solutions in progress
node runUnresolved.js

# Run a specific day
npx tsx resolved/day1/day1.js
```

## Helper Functions

- `readInput(import.meta.url)` - Get path to input.txt in current directory
- `readInputAsLines(path)` - Parse input as 2D array of tokens
- `readInputAsString(path)` - Read raw input as string
- `getAllDiagonals(matrix)` - Extract diagonals from 2D array
- `transposeStringsMatrix(matrix)` - Transpose string array

## Tech Stack

- Node.js v20+
- TypeScript (via tsx for dev)
- ES Modules
