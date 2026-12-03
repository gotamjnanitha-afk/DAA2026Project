// Greedy heuristic: sort by value per rupee, then take each item if it fits.
// Time: O(n log n) for sorting; space: O(n) for the sorted copy.
export function solveGreedy(attractions, budget) {
  const sorted = [...attractions].sort((a, b) => {
    const ratioDifference = (b.value / b.cost) - (a.value / a.cost);
    return ratioDifference || a.cost - b.cost;
  });
  const selected = [];
  let totalCost = 0;
  let totalValue = 0;

  for (const item of sorted) {
    if (totalCost + item.cost <= budget) {
      selected.push(item);
      totalCost += item.cost;
      totalValue += item.value;
    }
  }
  return { totalCost, totalValue, selected };
}
