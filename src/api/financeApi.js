// ─────────────────────────────────────────────────────────
// Mock API Layer — Simulates async backend REST calls
// All functions return Promises with realistic 300-700ms delay
// ─────────────────────────────────────────────────────────

import { mockTransactions } from "../data/mockData.js";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));
const randomDelay = () => delay(Math.random() * 400 + 300);

// In-memory store that persists during the session
let transactionStore = [...mockTransactions];

// ─── Transactions ─────────────────────────────────────────

/**
 * GET /api/transactions
 * Returns all transactions (optionally filtered by query params)
 */
export async function getTransactions({ type, category, search, sortBy = "date", sortOrder = "desc" } = {}) {
  await randomDelay();

  let result = [...transactionStore];

  // Filter
  if (type && type !== "all")       result = result.filter((t) => t.type === type);
  if (category && category !== "all") result = result.filter((t) => t.category === category);
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(
      (t) =>
        t.description.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        String(t.amount).includes(q)
    );
  }

  // Sort
  result.sort((a, b) => {
    let aVal = a[sortBy];
    let bVal = b[sortBy];
    if (sortBy === "date") {
      aVal = new Date(aVal).getTime();
      bVal = new Date(bVal).getTime();
    }
    return sortOrder === "asc" ? aVal - bVal : bVal - aVal;
  });

  return { data: result, total: result.length };
}

/**
 * POST /api/transactions
 * Creates a new transaction
 */
export async function createTransaction(payload) {
  await randomDelay();
  const newTxn = {
    id: `txn_${Date.now()}`,
    date: payload.date,
    amount: Number(payload.amount),
    category: payload.category,
    type: payload.type,
    description: payload.description,
  };
  transactionStore = [newTxn, ...transactionStore];
  return { data: newTxn };
}

/**
 * PUT /api/transactions/:id
 * Updates an existing transaction
 */
export async function updateTransaction(id, payload) {
  await randomDelay();
  transactionStore = transactionStore.map((t) =>
    t.id === id ? { ...t, ...payload, amount: Number(payload.amount) } : t
  );
  const updated = transactionStore.find((t) => t.id === id);
  if (!updated) throw new Error("Transaction not found");
  return { data: updated };
}

/**
 * DELETE /api/transactions/:id
 * Deletes a transaction
 */
export async function deleteTransaction(id) {
  await randomDelay();
  const exists = transactionStore.find((t) => t.id === id);
  if (!exists) throw new Error("Transaction not found");
  transactionStore = transactionStore.filter((t) => t.id !== id);
  return { message: "Transaction deleted successfully" };
}

// ─── Analytics / Summary ─────────────────────────────────

/**
 * GET /api/summary
 * Returns computed financial summary metrics
 */
export async function getSummary() {
  await randomDelay();

  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();

  const thisMonthTxns = transactionStore.filter((t) => {
    const d = new Date(t.date);
    return d.getMonth() === thisMonth && d.getFullYear() === thisYear;
  });

  const lastMonth = thisMonth === 0 ? 11 : thisMonth - 1;
  const lastMonthYear = thisMonth === 0 ? thisYear - 1 : thisYear;
  const lastMonthTxns = transactionStore.filter((t) => {
    const d = new Date(t.date);
    return d.getMonth() === lastMonth && d.getFullYear() === lastMonthYear;
  });

  const sum = (txns, type) =>
    txns.filter((t) => t.type === type).reduce((acc, t) => acc + t.amount, 0);

  const totalIncome  = sum(transactionStore, "income");
  const totalExpense = sum(transactionStore, "expense");
  const totalBalance = totalIncome - totalExpense;

  const monthIncome   = sum(thisMonthTxns, "income");
  const monthExpense  = sum(thisMonthTxns, "expense");
  const lastMonthExp  = sum(lastMonthTxns, "expense");

  const expenseChange =
    lastMonthExp > 0
      ? (((monthExpense - lastMonthExp) / lastMonthExp) * 100).toFixed(1)
      : "0.0";

  return {
    data: {
      totalBalance,
      totalIncome,
      totalExpense,
      monthIncome,
      monthExpense,
      expenseChangePercent: Number(expenseChange),
    },
  };
}

/**
 * GET /api/insights
 * Returns auto-generated financial insight cards
 */
export async function getInsights() {
  await randomDelay();

  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();
  const lastMonth = thisMonth === 0 ? 11 : thisMonth - 1;
  const lastMonthYear = thisMonth === 0 ? thisYear - 1 : thisYear;

  const expenses = transactionStore.filter((t) => t.type === "expense");
  const thisMonthExp = expenses.filter((t) => {
    const d = new Date(t.date);
    return d.getMonth() === thisMonth && d.getFullYear() === thisYear;
  });
  const lastMonthExp = expenses.filter((t) => {
    const d = new Date(t.date);
    return d.getMonth() === lastMonth && d.getFullYear() === lastMonthYear;
  });

  // Category breakdown
  const categoryTotals = {};
  thisMonthExp.forEach((t) => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
  });

  const sortedCats = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
  const topCategory = sortedCats[0] || ["None", 0];

  const sumExp = (arr) => arr.reduce((acc, t) => acc + t.amount, 0);
  const thisTotal = sumExp(thisMonthExp);
  const lastTotal = sumExp(lastMonthExp);
  const changePercent = lastTotal > 0
    ? (((thisTotal - lastTotal) / lastTotal) * 100).toFixed(1)
    : "0.0";

  // Savings rate
  const thisMonthInc = transactionStore
    .filter((t) => {
      const d = new Date(t.date);
      return t.type === "income" && d.getMonth() === thisMonth && d.getFullYear() === thisYear;
    })
    .reduce((acc, t) => acc + t.amount, 0);

  const savingsRate = thisMonthInc > 0
    ? (((thisMonthInc - thisTotal) / thisMonthInc) * 100).toFixed(1)
    : "0.0";

  return {
    data: [
      {
        id: "top_category",
        icon: "🔥",
        title: "Top Spending Category",
        value: topCategory[0],
        detail: `₹${topCategory[1].toLocaleString()} this month`,
        trend: "neutral",
      },
      {
        id: "monthly_change",
        icon: Number(changePercent) > 0 ? "📈" : "📉",
        title: "vs Last Month",
        value: `${Number(changePercent) > 0 ? "+" : ""}${changePercent}%`,
        detail: `Expenses ${Number(changePercent) > 0 ? "increased" : "decreased"} this month`,
        trend: Number(changePercent) > 0 ? "up" : "down",
      },
      {
        id: "savings_rate",
        icon: "💰",
        title: "Savings Rate",
        value: `${savingsRate}%`,
        detail: "Of income saved this month",
        trend: Number(savingsRate) >= 20 ? "positive" : "warning",
      },
      {
        id: "top_income",
        icon: "💼",
        title: "Primary Income Source",
        value: transactionStore
          .filter((t) => t.type === "income")
          .reduce(
            (top, t) =>
              !top || t.amount > top.amount ? t : top,
            null
          )?.category || "N/A",
        detail: "Largest single income category",
        trend: "positive",
      },
    ],
  };
}

/**
 * GET /api/charts/trend
 * Returns monthly income vs expense data for the trend chart
 */
export async function getBalanceTrend() {
  await randomDelay();

  const months = [];
  const now = new Date();

  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const m = d.getMonth();
    const y = d.getFullYear();

    const monthTxns = transactionStore.filter((t) => {
      const td = new Date(t.date);
      return td.getMonth() === m && td.getFullYear() === y;
    });

    const income  = monthTxns.filter((t) => t.type === "income").reduce((acc, t) => acc + t.amount, 0);
    const expense = monthTxns.filter((t) => t.type === "expense").reduce((acc, t) => acc + t.amount, 0);

    months.push({
      month: d.toLocaleString("default", { month: "short", year: "2-digit" }),
      Income: income,
      Expenses: expense,
      Balance: income - expense,
    });
  }

  return { data: months };
}

/**
 * GET /api/charts/breakdown
 * Returns category-wise expense breakdown for the pie chart
 */
export async function getCategoryBreakdown() {
  await randomDelay();

  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();

  const expenses = transactionStore.filter((t) => {
    const d = new Date(t.date);
    return t.type === "expense" && d.getMonth() === thisMonth && d.getFullYear() === thisYear;
  });

  const totals = {};
  expenses.forEach((t) => {
    totals[t.category] = (totals[t.category] || 0) + t.amount;
  });

  const COLORS = [
    "#6366f1", "#f43f5e", "#10b981", "#f59e0b",
    "#3b82f6", "#8b5cf6", "#ec4899", "#14b8a6",
  ];

  const data = Object.entries(totals).map(([name, value], i) => ({
    name,
    value,
    color: COLORS[i % COLORS.length],
  }));

  return { data };
}
