// 0/1 Knapsack using a 2D DP table.
// Time: O(n * B); space: O(n * B), where B is the integer budget.
export function solveDynamicProgramming(attractions, budget) {
  const n = attractions.length;
  const dp = Array.from({ length: n + 1 }, () => Array(budget + 1).fill(0));

  for (let i = 1; i <= n; i++) {
    const item = attractions[i - 1];
    for (let b = 0; b <= budget; b++) {
      dp[i][b] = dp[i - 1][b];
      if (item.cost <= b) {
        dp[i][b] = Math.max(dp[i][b], item.value + dp[i - 1][b - item.cost]);
      }
    }
  }

  const selected = [];
  let remaining = budget;
  for (let i = n; i > 0; i--) {
    if (dp[i][remaining] !== dp[i - 1][remaining]) {
      const item = attractions[i - 1];
      selected.push(item);
      remaining -= item.cost;
    }
  }
  selected.reverse();
  return {
    totalCost: selected.reduce((sum, item) => sum + item.cost, 0),
    totalValue: dp[n][budget],
    selected
  };
}
