import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Transaction, InsightData, SpendingCategory } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function computeInsights(
  transactions: Transaction[],
  spendingCategories: SpendingCategory[]
): InsightData {
  const totalIncome = transactions
    .filter((t) => t.type === "credit")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "debit")
    .reduce((sum, t) => sum + t.amount, 0);

  const savingsRate = totalIncome > 0
    ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100)
    : 0;

  const highestCategory = spendingCategories.reduce((a, b) =>
    a.value > b.value ? a : b
  );

  let budgetHealth: InsightData["budgetHealth"];
  let budgetScore: number;

  if (savingsRate >= 30) {
    budgetHealth = "Excellent";
    budgetScore = 90 + savingsRate * 0.33;
  } else if (savingsRate >= 20) {
    budgetHealth = "Good";
    budgetScore = 70 + savingsRate * 1;
  } else if (savingsRate >= 10) {
    budgetHealth = "Fair";
    budgetScore = 50 + savingsRate * 2;
  } else {
    budgetHealth = "Poor";
    budgetScore = Math.max(10, savingsRate * 5);
  }

  return {
    highestCategory: highestCategory.name,
    highestAmount: highestCategory.value,
    budgetHealth,
    budgetScore: Math.min(100, Math.round(budgetScore)),
    totalIncome,
    totalExpenses,
    savingsRate,
  };
}
