# Three-collection merge (TypeScript)

Merges three integer arrays into a new array in ascending order:

- `collection_1`: already sorted ascending (minimum to maximum)
- `collection_2`: already sorted ascending (minimum to maximum)
- `collection_3`: already sorted descending (maximum to minimum)

## Requirements

- Node.js 18 or newer
- npm

## Setup

```bash
npm install
```

## Run unit tests

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## Example

```ts
import { merge } from './src/merge';

const result = merge(
  [1, 4, 7],       // ascending
  [2, 5, 8],       // ascending
  [9, 6, 3],       // descending
);

console.log(result); // [1, 2, 3, 4, 5, 6, 7, 8, 9]
```
