// ─────────────────────────────────────────────
// Mock Financial Data — Simulates API payload
// ─────────────────────────────────────────────

export const CATEGORIES = {
  income: ["Salary", "Freelance", "Investment", "Bonus", "Rental Income"],
  expense: ["Food", "Housing", "Transport", "Health", "Entertainment", "Shopping", "Utilities", "Education"],
};

export const mockTransactions = [
  // ── January ──
  { id: "txn_001", date: "2026-01-01", amount: 85000, category: "Salary",       type: "income",  description: "Monthly salary — January" },
  { id: "txn_002", date: "2026-01-03", amount: 12000, category: "Housing",      type: "expense", description: "Apartment rent" },
  { id: "txn_003", date: "2026-01-05", amount: 3200,  category: "Food",         type: "expense", description: "Grocery shopping" },
  { id: "txn_004", date: "2026-01-10", amount: 1800,  category: "Transport",    type: "expense", description: "Monthly bus pass + Uber" },
  { id: "txn_005", date: "2026-01-12", amount: 15000, category: "Freelance",    type: "income",  description: "UI design project — Client A" },
  { id: "txn_006", date: "2026-01-18", amount: 2500,  category: "Entertainment",type: "expense", description: "Netflix, Spotify + concert" },
  { id: "txn_007", date: "2026-01-22", amount: 950,   category: "Utilities",    type: "expense", description: "Electricity & internet bill" },
  { id: "txn_008", date: "2026-01-28", amount: 4200,  category: "Shopping",     type: "expense", description: "New winter clothes" },

  // ── February ──
  { id: "txn_009", date: "2026-02-01", amount: 85000, category: "Salary",       type: "income",  description: "Monthly salary — February" },
  { id: "txn_010", date: "2026-02-04", amount: 12000, category: "Housing",      type: "expense", description: "Apartment rent" },
  { id: "txn_011", date: "2026-02-06", amount: 2800,  category: "Food",         type: "expense", description: "Grocery + dining out" },
  { id: "txn_012", date: "2026-02-09", amount: 8000,  category: "Investment",   type: "income",  description: "Mutual fund returns" },
  { id: "txn_013", date: "2026-02-14", amount: 3500,  category: "Shopping",     type: "expense", description: "Valentine's gifts" },
  { id: "txn_014", date: "2026-02-18", amount: 1200,  category: "Health",       type: "expense", description: "Doctor visit + pharmacy" },
  { id: "txn_015", date: "2026-02-25", amount: 850,   category: "Utilities",    type: "expense", description: "Electricity & internet" },

  // ── March ──
  { id: "txn_016", date: "2026-03-01", amount: 85000, category: "Salary",       type: "income",  description: "Monthly salary — March" },
  { id: "txn_017", date: "2026-03-03", amount: 12000, category: "Housing",      type: "expense", description: "Apartment rent" },
  { id: "txn_018", date: "2026-03-07", amount: 20000, category: "Bonus",        type: "income",  description: "Q1 performance bonus" },
  { id: "txn_019", date: "2026-03-10", amount: 5500,  category: "Food",         type: "expense", description: "Grocery + team lunch" },
  { id: "txn_020", date: "2026-03-15", amount: 6000,  category: "Education",    type: "expense", description: "Online course — React Advanced" },
  { id: "txn_021", date: "2026-03-20", amount: 1500,  category: "Transport",    type: "expense", description: "Cab rides + fuel" },
  { id: "txn_022", date: "2026-03-27", amount: 3000,  category: "Entertainment",type: "expense", description: "Trip to Surat" },

  // ── April (current) ──
  { id: "txn_023", date: "2026-04-01", amount: 85000, category: "Salary",       type: "income",  description: "Monthly salary — April" },
  { id: "txn_024", date: "2026-04-02", amount: 12000, category: "Housing",      type: "expense", description: "Apartment rent" },
  { id: "txn_025", date: "2026-04-02", amount: 8500,  category: "Freelance",    type: "income",  description: "Logo design — Client B" },
  { id: "txn_026", date: "2026-04-03", amount: 2200,  category: "Food",         type: "expense", description: "Weekly groceries" },
  { id: "txn_027", date: "2026-04-03", amount: 1200,  category: "Transport",    type: "expense", description: "Uber rides" },
  { id: "txn_028", date: "2026-04-04", amount: 4500,  category: "Shopping",     type: "expense", description: "New headphones" },

  // ── Older (last 2 months for comparison) ──
  { id: "txn_029", date: "2025-12-01", amount: 85000, category: "Salary",       type: "income",  description: "Monthly salary — December" },
  { id: "txn_030", date: "2025-12-03", amount: 12000, category: "Housing",      type: "expense", description: "Apartment rent" },
  { id: "txn_031", date: "2025-12-10", amount: 12000, category: "Freelance",    type: "income",  description: "Year-end freelance project" },
  { id: "txn_032", date: "2025-12-15", amount: 7500,  category: "Shopping",     type: "expense", description: "Christmas gifts" },
  { id: "txn_033", date: "2025-12-20", amount: 2000,  category: "Entertainment",type: "expense", description: "New Year celebration" },
  { id: "txn_034", date: "2025-12-25", amount: 5000,  category: "Investment",   type: "income",  description: "Dividend payout" },

  { id: "txn_035", date: "2025-11-01", amount: 85000, category: "Salary",       type: "income",  description: "Monthly salary — November" },
  { id: "txn_036", date: "2025-11-05", amount: 12000, category: "Housing",      type: "expense", description: "Apartment rent" },
  { id: "txn_037", date: "2025-11-12", amount: 3000,  category: "Health",       type: "expense", description: "Annual health check-up" },
  { id: "txn_038", date: "2025-11-18", amount: 5000,  category: "Rental Income",type: "income",  description: "Parking spot rental" },
  { id: "txn_039", date: "2025-11-22", amount: 4000,  category: "Entertainment",type: "expense", description: "Weekend getaway" },
  { id: "txn_040", date: "2025-11-28", amount: 1800,  category: "Food",         type: "expense", description: "Thanksgiving dinner" },
];
