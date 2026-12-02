import { solveBruteForce } from "./algorithms/brute-force.js";
import { solveDivideConquer } from "./algorithms/divide-conquer.js";
import { solveDynamicProgramming } from "./algorithms/dynamic-programming.js";
import { solveGreedy } from "./algorithms/greedy.js";

const sample = [
  { name: "Beach Visit", cost: 1000, value: 40 },
  { name: "Museum", cost: 800, value: 30 },
  { name: "Waterfall", cost: 1500, value: 60 },
  { name: "Adventure Park", cost: 2000, value: 80 },
  { name: "Hill Viewpoint", cost: 1200, value: 50 },
  { name: "Boat Ride", cost: 1000, value: 45 },
  { name: "Historical Fort", cost: 700, value: 25 },
  { name: "Wildlife Park", cost: 1800, value: 70 }
];

const algorithms = {
  brute: {
    label: "Brute Force", eyebrow: "APPROACH 01", time: "O(2ⁿ)", space: "O(n)",
    summary: "Brute force checks every possible combination of attractions and keeps the feasible combination with the highest total experience value.",
    steps: ["Start with an empty selection and a best value of zero.", "Generate every possible include-or-exclude combination of attractions.", "Calculate the total cost and value of each combination.", "Ignore combinations that exceed the budget.", "Keep the affordable combination with the highest experience value."]
  },
  divide: {
    label: "Divide & Conquer", eyebrow: "APPROACH 02", time: "O(2ⁿ)", space: "O(2ⁿ⁄²)",
    summary: "Divide and conquer splits the attractions into two halves, generates possible selections in each half, and combines the two lists to find the best affordable trip.",
    steps: ["Divide the attraction list into a left half and a right half.", "Recursively generate every subset of the left half.", "Recursively generate every subset of the right half.", "Combine one left subset with one right subset and check its total cost.", "Choose the affordable combined selection with the highest value."],
    note: "This educational meet-in-the-middle version uses O(2ⁿ) time for the straightforward pairwise combination step and O(2ⁿ⁄²) space for each half's subset list."
  },
  dp: {
    label: "Dynamic Programming", eyebrow: "APPROACH 03", time: "O(n × B)", space: "O(n × B)",
    summary: "Dynamic programming builds solutions for smaller budgets and reuses them to calculate the best value for larger budgets. Each attraction can be selected at most once.",
    steps: ["Create a table for every attraction prefix and every budget from zero to the maximum budget.", "For each attraction, compare skipping it with taking it.", "Taking it is allowed only when its cost fits the current budget.", "Store the larger of those two values in the table.", "Trace back through the table to identify the selected attractions."]
  },
  greedy: {
    label: "Greedy", eyebrow: "APPROACH 04", time: "O(n log n)", space: "O(n)",
    summary: "Greedy sorts attractions by experience value per rupee and selects the best ratio first whenever it fits the remaining budget.",
    steps: ["Calculate the experience-value-to-cost ratio for every attraction.", "Sort attractions from highest ratio to lowest ratio.", "Start with the full budget available.", "Select the next attraction if its cost fits the remaining budget.", "Continue until every attraction has been checked."],
    note: "Greedy is a fast heuristic for this 0/1 selection problem. It does not always find the globally optimal combination; the other exact methods can."
  }
};

const $ = (id) => document.getElementById(id);
const rows = $("attractionRows");
let currentResults = {};
let activeAlgorithm = "brute";

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch]);
}

function addRow(item = { name: "", cost: "", value: "" }) {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td><input class="name-input" aria-label="Attraction name" maxlength="50" placeholder="Place name" value="${escapeHTML(item.name)}"></td>
    <td><input class="cost-input" aria-label="Attraction cost in rupees" type="number" min="1" step="1" placeholder="₹" value="${item.cost}"></td>
    <td><input class="value-input" aria-label="Experience value" type="number" min="1" step="1" placeholder="Value" value="${item.value}"></td>
    <td><button class="remove-row" type="button" aria-label="Remove attraction" title="Remove">×</button></td>`;
  tr.querySelector(".remove-row").addEventListener("click", () => {
    tr.remove();
    updateCount();
  });
  rows.appendChild(tr);
  updateCount();
}

function updateCount() {
  $("attractionCount").textContent = `${rows.children.length} place${rows.children.length === 1 ? "" : "s"}`;
}

function getInput() {
  const budget = Number($("budget").value);
  const attractions = [...rows.querySelectorAll("tr")].map((tr, index) => ({
    id: index,
    name: tr.querySelector(".name-input").value.trim(),
    cost: Number(tr.querySelector(".cost-input").value),
    value: Number(tr.querySelector(".value-input").value)
  }));

  if (!Number.isSafeInteger(budget) || budget <= 0) throw new Error("Enter a whole-number budget greater than zero.");
  if (attractions.length === 0) throw new Error("Add at least one attraction.");
  if (attractions.length > 20) throw new Error("Please use 20 or fewer attractions so the exact algorithms can run comfortably.");
  for (let i = 0; i < attractions.length; i++) {
    const a = attractions[i];
    if (!a.name) throw new Error(`Enter a name for attraction ${i + 1}.`);
    if (!Number.isSafeInteger(a.cost) || a.cost <= 0) throw new Error(`Enter a positive whole-number cost for "${a.name}".`);
    if (!Number.isSafeInteger(a.value) || a.value <= 0) throw new Error(`Enter a positive whole-number experience value for "${a.name}".`);
  }
  return { budget, attractions };
}

function runTimed(fn, attractions, budget) {
  const start = performance.now();
  const result = fn(attractions, budget);
  result.runtimeMs = performance.now() - start;
  return result;
}

function compareAll() {
  $("validationMessage").textContent = "";
  let input;
  try {
    input = getInput();
  } catch (error) {
    $("validationMessage").textContent = error.message;
    return;
  }

  $("compareBtn").disabled = true;
  $("compareBtn").textContent = "Computing…";
  // Yield once so the button state can paint before the algorithms run.
  setTimeout(() => {
    try {
      currentResults = {
        brute: runTimed(solveBruteForce, input.attractions, input.budget),
        divide: runTimed(solveDivideConquer, input.attractions, input.budget),
        dp: runTimed(solveDynamicProgramming, input.attractions, input.budget),
        greedy: runTimed(solveGreedy, input.attractions, input.budget)
      };
      $("emptyState").classList.add("hidden");
      $("resultContent").classList.remove("hidden");
      $("comparisonSection").classList.remove("hidden");
      renderComparison();
      renderResult(activeAlgorithm);
    } catch (error) {
      $("validationMessage").textContent = `Could not calculate results: ${error.message}`;
    } finally {
      $("compareBtn").disabled = false;
      $("compareBtn").innerHTML = 'Compare all algorithms <span>→</span>';
    }
  }, 20);
}

function formatMs(ms) {
  if (ms < 0.01) return `${ms.toFixed(4)} ms`;
  return `${ms.toFixed(2)} ms`;
}

function renderResult(key) {
  const meta = algorithms[key];
  const result = currentResults[key];
  if (!result) return;
  activeAlgorithm = key;
  document.querySelectorAll(".tab").forEach(tab => {
    const selected = tab.dataset.algorithm === key;
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-selected", String(selected));
  });
  $("resultEyebrow").textContent = meta.eyebrow;
  $("resultName").textContent = meta.label;
  $("timeComplexity").textContent = meta.time;
  $("algorithmSummary").textContent = meta.summary;
  $("totalCost").textContent = `₹${result.totalCost.toLocaleString("en-IN")}`;
  $("totalValue").textContent = result.totalValue.toLocaleString("en-IN");
  $("remainingBudget").textContent = `₹${(Number($("budget").value) - result.totalCost).toLocaleString("en-IN")}`;
  $("selectedCount").textContent = `${result.selected.length} selected`;
  $("selectedList").innerHTML = result.selected.length
    ? result.selected.map(a => `<li><span>${escapeHTML(a.name)}</span><strong>₹${a.cost.toLocaleString("en-IN")}</strong></li>`).join("")
    : '<li class="no-selection">No attractions selected.</li>';
  $("stepsList").innerHTML = meta.steps.map(step => `<li>${escapeHTML(step)}</li>`).join("");
  $("timeDetail").textContent = meta.time;
  $("spaceDetail").textContent = meta.space;
  $("runtimeDetail").textContent = formatMs(result.runtimeMs);
  $("algorithmNote").textContent = meta.note || "The goal is to maximize total experience value while keeping the total cost within the entered budget.";
}

function renderComparison() {
  const order = ["brute", "divide", "dp", "greedy"];
  $("comparisonRows").innerHTML = order.map(key => {
    const r = currentResults[key], m = algorithms[key];
    return `<tr><td>${m.label}</td><td>${r.totalValue}</td><td>₹${r.totalCost.toLocaleString("en-IN")}</td><td>${m.time}</td><td>${formatMs(r.runtimeMs)}</td></tr>`;
  }).join("");
}

$("addRowBtn").addEventListener("click", () => addRow());
$("compareBtn").addEventListener("click", compareAll);
$("budget").addEventListener("input", () => { currentResults = {}; });
$("resetBtn").addEventListener("click", () => {
  $("budget").value = 5000;
  rows.innerHTML = "";
  sample.forEach(addRow);
  $("validationMessage").textContent = "";
  currentResults = {};
  $("resultContent").classList.add("hidden");
  $("comparisonSection").classList.add("hidden");
  $("emptyState").classList.remove("hidden");
});
document.querySelectorAll(".tab").forEach(tab => tab.addEventListener("click", () => {
  if (!Object.keys(currentResults).length) {
    $("validationMessage").textContent = "Enter your details and compare the algorithms first.";
    return;
  }
  renderResult(tab.dataset.algorithm);
}));

sample.forEach(addRow);
