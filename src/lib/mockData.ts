import { Transaction, BalanceTrendPoint, SpendingCategory } from "@/types";

export const mockTransactions: Transaction[] = [
  { id: "1", title: "Monthly Salary", amount: 8500, type: "credit", category: "Salary", date: "2024-01-30", description: "Regular monthly salary payment", avatar: "S" },
  { id: "2", title: "Apartment Rent", amount: 1800, type: "debit", category: "Rent", date: "2024-01-28", description: "Monthly rent payment", avatar: "R" },
  { id: "3", title: "Grocery Store", amount: 245.50, type: "debit", category: "Food & Dining", date: "2024-01-27", description: "Weekly grocery shopping", avatar: "G" },
  { id: "4", title: "Netflix Subscription", amount: 15.99, type: "debit", category: "Entertainment", date: "2024-01-26", description: "Monthly streaming subscription", avatar: "N" },
  { id: "5", title: "Freelance Project", amount: 2400, type: "credit", category: "Other", date: "2024-01-25", description: "Web development project payment", avatar: "F" },
  { id: "6", title: "Restaurant Dinner", amount: 87.30, type: "debit", category: "Food & Dining", date: "2024-01-24", description: "Dinner at Italian restaurant", avatar: "D" },
  { id: "7", title: "Uber Ride", amount: 22.50, type: "debit", category: "Transport", date: "2024-01-23", description: "Ride to airport", avatar: "U" },
  { id: "8", title: "Doctor Visit", amount: 150, type: "debit", category: "Healthcare", date: "2024-01-22", description: "Annual checkup", avatar: "H" },
  { id: "9", title: "Amazon Shopping", amount: 189.99, type: "debit", category: "Shopping", date: "2024-01-21", description: "Electronics purchase", avatar: "A" },
  { id: "10", title: "Electric Bill", amount: 95, type: "debit", category: "Utilities", date: "2024-01-20", description: "Monthly electricity bill", avatar: "E" },
  { id: "11", title: "Stock Dividend", amount: 340, type: "credit", category: "Investment", date: "2024-01-19", description: "Quarterly dividend payout", avatar: "I" },
  { id: "12", title: "Coffee Shop", amount: 34.20, type: "debit", category: "Food & Dining", date: "2024-01-18", description: "Morning coffee runs", avatar: "C" },
  { id: "13", title: "Gym Membership", amount: 49.99, type: "debit", category: "Healthcare", date: "2024-01-17", description: "Monthly gym subscription", avatar: "G" },
  { id: "14", title: "Spotify Premium", amount: 9.99, type: "debit", category: "Entertainment", date: "2024-01-16", description: "Music streaming", avatar: "S" },
  { id: "15", title: "Bonus Payment", amount: 1500, type: "credit", category: "Salary", date: "2024-01-15", description: "Performance bonus Q4", avatar: "B" },
  { id: "16", title: "Internet Bill", amount: 65, type: "debit", category: "Utilities", date: "2024-01-14", description: "Monthly broadband bill", avatar: "W" },
  { id: "17", title: "Clothing Store", amount: 225, type: "debit", category: "Shopping", date: "2024-01-13", description: "New work attire", avatar: "C" },
  { id: "18", title: "Pharmacy", amount: 45.60, type: "debit", category: "Healthcare", date: "2024-01-12", description: "Prescription medication", avatar: "P" },
  { id: "19", title: "Movie Tickets", amount: 38, type: "debit", category: "Entertainment", date: "2024-01-11", description: "Weekend movie outing", avatar: "M" },
  { id: "20", title: "Mutual Fund SIP", amount: 500, type: "debit", category: "Investment", date: "2024-01-10", description: "Monthly SIP investment", avatar: "F" },
  { id: "21", title: "Consulting Fee", amount: 1200, type: "credit", category: "Other", date: "2024-01-09", description: "Strategy consulting project", avatar: "C" },
  { id: "22", title: "Gas Station", amount: 60, type: "debit", category: "Transport", date: "2024-01-08", description: "Vehicle fuel", avatar: "G" },
  { id: "23", title: "Pizza Delivery", amount: 42.50, type: "debit", category: "Food & Dining", date: "2024-01-07", description: "Team pizza night", avatar: "P" },
  { id: "24", title: "Water Bill", amount: 35, type: "debit", category: "Utilities", date: "2024-01-06", description: "Monthly water utility", avatar: "W" },
  { id: "25", title: "Online Course", amount: 199, type: "debit", category: "Other", date: "2024-01-05", description: "Advanced TypeScript course", avatar: "O" },
];

export const balanceTrend: BalanceTrendPoint[] = [
  { month: "Aug", balance: 18200, income: 8500, expenses: 3800 },
  { month: "Sep", balance: 20100, income: 9200, expenses: 4100 },
  { month: "Oct", balance: 19500, income: 8800, expenses: 5200 },
  { month: "Nov", balance: 22300, income: 10500, expenses: 3900 },
  { month: "Dec", balance: 24800, income: 12000, expenses: 4500 },
  { month: "Jan", balance: 28400, income: 13500, expenses: 3650 },
];

export const spendingCategories: SpendingCategory[] = [
  { name: "Food & Dining", value: 409.5, color: "#6366f1" },
  { name: "Rent", value: 1800, color: "#8b5cf6" },
  { name: "Shopping", value: 414.99, color: "#a78bfa" },
  { name: "Healthcare", value: 245.59, color: "#10b981" },
  { name: "Transport", value: 82.5, color: "#f59e0b" },
  { name: "Entertainment", value: 63.98, color: "#ef4444" },
  { name: "Utilities", value: 195, color: "#06b6d4" },
  { name: "Investment", value: 500, color: "#84cc16" },
];

export const incomeSparkline = [6200, 7100, 6800, 8200, 7900, 8500];
export const expenseSparkline = [3200, 4100, 3800, 4500, 3900, 3650];
export const balanceSparkline = [18200, 20100, 19500, 22300, 24800, 28400];
