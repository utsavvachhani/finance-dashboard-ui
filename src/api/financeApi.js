// ─────────────────────────────────────────────────────────
// Mock API Layer — Simulates async backend REST calls
// Utilizes strictly structured sets over 12 months
// ─────────────────────────────────────────────────────────

import { userDataSets, CATEGORIES } from "../data/mockData.js";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));
const randomDelay = () => delay(Math.random() * 200 + 100);

const USERS = ["utsav", "jil", "darshil", "jay", "rahul"];

// Deep copy the initial static mock datasets so that additions during the session apply successfully and stay localized
let globalStore = {};
USERS.forEach(u => {
  // It's crucial to array-clone and object-clone the mocked sets
  globalStore[u] = userDataSets[u].map(txn => ({ ...txn }));
});

// ─── Transactions ─────────────────────────────────────────

export async function getTransactions(user, { type, category, search, sortBy = "date", sortOrder = "desc", page = 1, limit = null } = {}) {
  await randomDelay();
  
  if (!globalStore[user]) throw new Error("User not found");
  let result = [...globalStore[user]];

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

  const total = result.length;

  // Pagination
  if (page && limit) {
    const startIndex = (page - 1) * limit;
    result = result.slice(startIndex, startIndex + limit);
  }

  return { data: result, total };
}

export async function createTransaction(user, payload) {
  await randomDelay();
  if (!globalStore[user]) throw new Error("User not found");

  const newTxn = {
    id: `txn_${Date.now()}`,
    date: payload.date,
    amount: Number(payload.amount),
    category: payload.category,
    type: payload.type,
    description: payload.description,
    user: user
  };
  globalStore[user] = [newTxn, ...globalStore[user]];
  return { data: newTxn };
}

export async function updateTransaction(user, id, payload) {
  await randomDelay();
  if (!globalStore[user]) throw new Error("User not found");

  globalStore[user] = globalStore[user].map((t) =>
    t.id === id ? { ...t, ...payload, amount: Number(payload.amount) } : t
  );
  const updated = globalStore[user].find((t) => t.id === id);
  if (!updated) throw new Error("Transaction not found");
  return { data: updated };
}

export async function deleteTransaction(user, id) {
  await randomDelay();
  if (!globalStore[user]) throw new Error("User not found");

  const exists = globalStore[user].find((t) => t.id === id);
  if (!exists) throw new Error("Transaction not found");
  globalStore[user] = globalStore[user].filter((t) => t.id !== id);
  return { message: "Transaction deleted successfully" };
}

// ─── Analytics / Summary ─────────────────────────────────

export async function getSummary(user) {
  await randomDelay();
  const store = globalStore[user] || [];

  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();

  const thisMonthTxns = store.filter((t) => {
    const d = new Date(t.date);
    return d.getMonth() === thisMonth && d.getFullYear() === thisYear;
  });

  const lastMonth = thisMonth === 0 ? 11 : thisMonth - 1;
  const lastMonthYear = thisMonth === 0 ? thisYear - 1 : thisYear;
  const lastMonthTxns = store.filter((t) => {
    const d = new Date(t.date);
    return d.getMonth() === lastMonth && d.getFullYear() === lastMonthYear;
  });

  const sum = (txns, type) =>
    txns.filter((t) => t.type === type).reduce((acc, t) => acc + t.amount, 0);

  const totalIncome  = sum(store, "income");
  const totalExpense = sum(store, "expense");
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

export async function getInsights(user) {
  await randomDelay();
  const store = globalStore[user] || [];

  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();
  const lastMonth = thisMonth === 0 ? 11 : thisMonth - 1;
  const lastMonthYear = thisMonth === 0 ? thisYear - 1 : thisYear;

  const expenses = store.filter((t) => t.type === "expense");
  const thisMonthExp = expenses.filter((t) => {
    const d = new Date(t.date);
    return d.getMonth() === thisMonth && d.getFullYear() === thisYear;
  });
  const lastMonthExp = expenses.filter((t) => {
    const d = new Date(t.date);
    return d.getMonth() === lastMonth && d.getFullYear() === lastMonthYear;
  });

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

  const thisMonthInc = store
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
        value: store
          .filter((t) => t.type === "income")
          .reduce(
            (top, t) =>
              !top || t.amount > top.amount ? t : top,
            null
          )?.category || "N/A",
        detail: "Largest income category",
        trend: "positive",
      },
    ],
  };
}

export async function getBalanceTrend(user) {
  await randomDelay();
  const store = globalStore[user] || [];

  const months = [];
  const now = new Date();

  // Changed to 12 months exactly as requested by user
  for (let i = 11; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const m = d.getMonth();
    const y = d.getFullYear();

    const monthTxns = store.filter((t) => {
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

export async function getCategoryBreakdown(user) {
  await randomDelay();
  const store = globalStore[user] || [];

  const now = new Date();
  const thisMonth = now.getMonth();
  const thisYear = now.getFullYear();

  const expenses = store.filter((t) => {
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

/**
 * GET /api/charts/comparison
 * Returns top income vs top expense categories
 */
export async function getSubcategoryComparison(user) {
  await randomDelay();
  const store = globalStore[user] || [];

  const totals = {};
  store.forEach(t => {
    if (!totals[t.category]) totals[t.category] = { category: t.category, Income: 0, Expense: 0 };
    if (t.type === "income") totals[t.category].Income += t.amount;
    else totals[t.category].Expense += t.amount;
  });

  const data = Object.values(totals)
    .sort((a, b) => (b.Income + b.Expense) - (a.Income + a.Expense))
    .slice(0, 10);

  return { data };
}
