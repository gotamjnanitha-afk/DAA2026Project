# Algorithm Explorer – Smart Trip Budget Optimizer

A browser-based educational project that compares four approaches to the 0/1 knapsack problem. Enter a budget and tourist attractions; each algorithm tries to maximize total experience value without exceeding the budget.

## Features
- Editable budget and attraction list
- Input validation with clear messages
- Brute Force, Divide & Conquer, Dynamic Programming and Greedy
- Step-by-step explanations and time/space complexity
- Result comparison table and measured browser runtime
- Responsive layout

## Run locally
Because the JavaScript files use ES modules, run the project through a local web server (not by opening `index.html` directly).

### VS Code
1. Open this folder in VS Code.
2. Install the **Live Server** extension if it is not already installed.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

Alternatively, from this folder run:
```bash
python -m http.server 5500
```
Then open `http://localhost:5500`.

## Deploy
This is a static website. Push the project to GitHub, then import the repository into Netlify. Use the project root as the publish directory. No build command is required.

## Algorithms and complexity
Let `n` be the number of attractions and `B` be the integer budget.

| Algorithm | Time | Auxiliary space | Notes |
|---|---:|---:|---|
| Brute Force | O(2^n) | O(n) | Checks all subsets recursively |
| Divide & Conquer | O(2^n) | O(2^(n/2)) | Enumerates subsets of two halves and combines every pair |
| Dynamic Programming | O(nB) | O(nB) | Exact 0/1 knapsack using a table |
| Greedy | O(n log n) | O(n) | Fast heuristic; not guaranteed optimal |

**Important:** Dynamic Programming's complexity depends on the numeric budget, so this implementation validates that the budget is a positive whole number. For practical browser performance, the form limits the attraction count to 20. Runtime measurements are device-dependent and should not be confused with Big-O complexity.
