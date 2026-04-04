// ─────────────────────────────────────────────
// Utility helpers: formatting, calculations
// ─────────────────────────────────────────────

/**
 * Format a number as Indian Rupee currency
 * e.g. 85000 → ₹85,000
 */
export function formatCurrency(amount, compact = false) {
  if (compact && amount >= 100000) {
    return `₹${(amount / 100000).toFixed(1)}L`;
  }
  if (compact && amount >= 1000) {
    return `₹${(amount / 1000).toFixed(1)}K`;
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format an ISO date string to a readable label
 * e.g. "2026-04-04" → "Apr 04, 2026"
 */
export function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
}

/**
 * Get month-year label
 * e.g. new Date() → "April 2026"
 */
export function getMonthYear(date = new Date()) {
  return date.toLocaleString("default", { month: "long", year: "numeric" });
}

/**
 * Calculate percentage change between two values
 */
export function percentChange(current, previous) {
  if (!previous || previous === 0) return 0;
  return ((current - previous) / previous) * 100;
}

/**
 * Truncate a string to maxLength with ellipsis
 */
export function truncate(str, maxLength = 40) {
  if (!str) return "";
  return str.length > maxLength ? str.slice(0, maxLength) + "…" : str;
}

/**
 * Get the color class for transaction type
 */
export function typeColor(type) {
  return type === "income" ? "text-emerald-400" : "text-rose-400";
}

/**
 * Get the sign prefix for a transaction amount
 */
export function amountWithSign(amount, type) {
  return type === "income" ? `+${formatCurrency(amount)}` : `-${formatCurrency(amount)}`;
}

/**
 * Debounce function for search inputs
 */
export function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/**
 * Export transactions to CSV
 */
export function exportToCSV(transactions, filename = "transactions.csv") {
  const headers = ["ID", "Date", "Description", "Category", "Type", "Amount"];
  const rows = transactions.map((t) => [
    t.id,
    t.date,
    `"${t.description}"`,
    t.category,
    t.type,
    t.amount,
  ]);

  const csvContent = [headers, ...rows].map((r) => r.join(",")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}
