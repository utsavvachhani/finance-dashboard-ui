export type Role = "admin" | "viewer";

export type TransactionCategory =
  | "Food & Dining"
  | "Salary"
  | "Rent"
  | "Shopping"
  | "Transport"
  | "Healthcare"
  | "Entertainment"
  | "Utilities"
  | "Investment"
  | "Other";

export type TransactionType = "credit" | "debit";

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  date: string;
  description: string;
  avatar: string;
}

export interface BalanceTrendPoint {
  month: string;
  balance: number;
  income: number;
  expenses: number;
}

export interface SpendingCategory {
  name: string;
  value: number;
  color: string;
}

export interface InsightData {
  highestCategory: string;
  highestAmount: number;
  budgetHealth: "Excellent" | "Good" | "Fair" | "Poor";
  budgetScore: number;
  totalIncome: number;
  totalExpenses: number;
  savingsRate: number;
}
