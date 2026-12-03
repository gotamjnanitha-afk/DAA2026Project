// Divide and Conquer (meet-in-the-middle style):
// split the items, recursively list each half's subsets, then combine them.
// Pairwise combination is O(2^(n/2) * 2^(n/2)) = O(2^n).
// Space: O(2^(n/2)) to store subset lists for the two halves.
export function solveDivideConquer(attractions, budget) {
  function enumerate(items, offset = 0) {
    if (items.length === 0) return [{ cost: 0, value: 0, selected: [] }];
    const [first, ...rest] = items;
    const without = enumerate(rest, offset + 1);
    const withFirst = without.map(subset => ({
      cost: subset.cost + first.cost,
      value: subset.value + first.value,
      selected: [first, ...subset.selected]
    }));
    return [...without, ...withFirst];
  }

  const middle = Math.floor(attractions.length / 2);
  const leftSubsets = enumerate(attractions.slice(0, middle));
  const rightSubsets = enumerate(attractions.slice(middle));
  let best = { totalCost: 0, totalValue: 0, selected: [] };

  for (const left of leftSubsets) {
    if (left.cost > budget) continue;
    for (const right of rightSubsets) {
      const cost = left.cost + right.cost;
      if (cost > budget) continue;
      const value = left.value + right.value;
      if (value > best.totalValue || (value === best.totalValue && cost < best.totalCost)) {
        best = { totalCost: cost, totalValue: value, selected: [...left.selected, ...right.selected] };
      }
    }
  }
  return best;
}
