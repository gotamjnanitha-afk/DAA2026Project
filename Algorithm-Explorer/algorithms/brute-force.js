// Brute Force: enumerate all 2^n possible subsets.
// Time: O(2^n); auxiliary space: O(n) for recursion and the current selection.
export function solveBruteForce(attractions, budget) {
  let best = { totalCost: 0, totalValue: 0, selected: [] };
  const chosen = [];

  function search(index, cost, value) {
    if (cost > budget) return;
    if (index === attractions.length) {
      if (value > best.totalValue || (value === best.totalValue && cost < best.totalCost)) {
        best = { totalCost: cost, totalValue: value, selected: [...chosen] };
      }
      return;
    }

    search(index + 1, cost, value);
    chosen.push(attractions[index]);
    search(index + 1, cost + attractions[index].cost, value + attractions[index].value);
    chosen.pop();
  }

  search(0, 0, 0);
  return best;
}
