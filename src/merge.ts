export function merge(
  collection_1: number[],
  collection_2: number[],
  collection_3: number[],
): number[] {
  const result: number[] = [];

  let i = 0;
  let j = 0;
  let k = collection_3.length - 1;

  while (
    i < collection_1.length ||
    j < collection_2.length ||
    k >= 0
  ) {
    let next = Infinity;
    let source: 0 | 1 | 2 | 3 = 0;

    if (i < collection_1.length && collection_1[i] < next) {
      next = collection_1[i];
      source = 1;
    }

    if (j < collection_2.length && collection_2[j] < next) {
      next = collection_2[j];
      source = 2;
    }

    if (k >= 0 && collection_3[k] < next) {
      next = collection_3[k];
      source = 3;
    }

    result.push(next);

    if (source === 1) i++;
    else if (source === 2) j++;
    else if (source === 3) k--;
  }

  return result;
}
