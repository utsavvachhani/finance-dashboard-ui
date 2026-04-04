<div align="center">

# 💰 FinanceIQ — Finance Dashboard UI

**A premium, interactive personal finance dashboard built with React + Vite.**  
Track spending, visualize trends, manage transactions, and gain smart insights — all in one sleek dark-themed interface.

[![React](https://img.shields.io/badge/React-19-61dafb?style=flat-square&logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite)](https://vite.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)
[![Recharts](https://img.shields.io/badge/Recharts-2-8884d8?style=flat-square)](https://recharts.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=flat-square)](LICENSE)

</div>

---

## 📸 Screenshots

| Dashboard | Transactions | Insights |
|-----------|-------------|---------|
| KPI cards, area chart, donut chart | Sortable/filterable table | Auto-generated data observations |

---

## 🚀 Quick Start

```bash
# 1. Clone the repository
git clone https://github.com/your-username/finance-dashboard-ui.git
cd finance-dashboard-ui

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open **http://localhost:5173** in your browser. That's it — no environment variables, no backend, no database setup required.

---

## ✨ Features

### 📊 Dashboard Overview
- **KPI Summary Cards** — Total Balance, Monthly Income, Monthly Expenses with trend indicators
- **Balance Trend Chart** — 6-month area chart with gradient fills (Income vs Expenses)
- **Spending Breakdown** — Interactive donut chart with category-wise percentage labels
- All data loads **asynchronously**, simulating real API requests with loading skeletons

### 💳 Transaction Management
- **40 mock transactions** across 6 months and 13 categories
- **Real-time search** — fuzzy search across description, category, and amount
- **Smart filtering** — by Type (Income/Expense) and Category
- **Multi-column sorting** — Date (newest/oldest), Amount (high/low)
- **Admin-only actions** — Edit and Delete transactions with animated row removal
- **Export to CSV** — one-click export of the filtered transaction list

### 🔐 Role-Based UI (RBAC Simulator)
| Feature | Viewer | Admin |
|---------|--------|-------|
| View dashboard & charts | ✅ | ✅ |
| View transactions | ✅ | ✅ |
| Search & filter | ✅ | ✅ |
| Add transaction (FAB) | ❌ | ✅ |
| Edit transaction | ❌ | ✅ |
| Delete transaction | ❌ | ✅ |
| Export CSV | ❌ | ✅ |

Switch roles instantly using the **Viewer / Admin toggle** in the sidebar — no login required.

### 💡 Insights Engine
Automatically computed from the transaction data every time data changes:
- 🔥 **Top spending category** this month with amount
- 📈 **Month-over-month change** in expenses (%)
- 💰 **Savings rate** — % of income saved this month
- 💼 **Primary income source** — largest income category overall

### 🎨 UI / UX
- **Premium Dark Glass** aesthetic — `backdrop-blur`, dark surfaces, subtle gradients
- **Framer Motion** animations — page elements slide in, rows animate out on delete
- **Skeleton loaders** — every data section shows a pulse skeleton while loading
- **Responsive layout** — adapts from wide desktop to mobile
- **Collapsible sidebar** — collapses to icon-only for more content space

---

## 🗂️ Project Structure

```
src/
├── api/
│   └── financeApi.js         # Mock API layer — async REST-like functions
│                             # GET /transactions, POST, PUT, DELETE
│                             # GET /summary, /insights, /charts/trend, /charts/breakdown
│
├── context/
│   └── AppContext.jsx         # Global state via useReducer + Context API
│                             # Manages: role, transactions, filters, summary,
│                             #          insights, trendData, breakdownData, loading, error
│
├── data/
│   └── mockData.js           # 40 seed transactions (Nov 2025 – Apr 2026)
│                             # Category constants for income & expense
│
├── utils/
│   └── helpers.js            # formatCurrency, formatDate, amountWithSign,
│                             # typeColor, percentChange, exportToCSV, debounce
│
├── pages/
│   ├── dashboard/
│   │   └── DashboardPage.jsx  # Parallel API: summary + trend + breakdown + insights
│   ├── transactions/
│   │   └── TransactionsPage.jsx  # Re-fetches on every filter change
│   └── insights/
│       └── InsightsPage.jsx   # Full-page insights + spending breakdown list
│
├── components/
│   ├── layout/
│   │   ├── AppLayout.jsx     # Root layout — Sidebar + Header + <Outlet />
│   │   ├── Sidebar.jsx       # NavLink navigation + RoleSwitcher
│   │   └── Header.jsx        # Dynamic title from route + role badge
│   │
│   ├── ui/
│   │   ├── RoleSwitcher.jsx  # Viewer / Admin toggle buttons
│   │   └── Skeleton.jsx      # Animated shimmer placeholder
│   │
│   ├── cards/
│   │   └── SummaryCards.jsx  # 3 animated glass metric cards
│   │
│   ├── charts/
│   │   ├── BalanceTrend.jsx   # Recharts AreaChart — 6-month trend
│   │   └── CategoryPie.jsx    # Recharts PieChart — spending donut
│   │
│   ├── transactions/
│   │   ├── FilterBar.jsx      # Search + Type + Category + Sort controls
│   │   ├── TransactionTable.jsx  # Sortable table with Admin action buttons
│   │   └── TransactionModal.jsx  # Add / Edit modal with form validation
│   │
│   └── insights/
│       ├── InsightsPanel.jsx   # Grid of insight cards with trend color coding
│       └── SpendingBreakdown.jsx  # Ranked list with animated progress bars
│
├── App.jsx                    # BrowserRouter + Routes + AppProvider wrapper
├── main.jsx                   # React DOM entry point
└── index.css                  # Full design system — tokens, components, responsive
```

---

## 🧠 How Data Flows

```
mockData.js
    │
    ▼
financeApi.js  ← simulates async REST API (300–700ms artificial delay)
    │
    ├── getTransactions()     → filter, search, sort, return array
    ├── createTransaction()   → add to in-memory store, return new object
    ├── updateTransaction()   → mutate in store, return updated object
    ├── deleteTransaction()   → remove from store
    ├── getSummary()          → compute totals, month-over-month metrics
    ├── getInsights()         → top category, savings rate, % change
    ├── getBalanceTrend()     → 6-month Income/Expense/Balance series
    └── getCategoryBreakdown()→ per-category expense totals for current month
          │
          ▼
    AppContext (useReducer)
          │
          ├── dispatch(SET_TRANSACTIONS)
          ├── dispatch(SET_SUMMARY)
          ├── dispatch(SET_INSIGHTS)
          ├── dispatch(SET_TREND)
          ├── dispatch(SET_BREAKDOWN)
          ├── dispatch(SET_LOADING)
          └── dispatch(SET_FILTERS) ← triggers re-fetch in TransactionsPage
                │
                ▼
          Page Components
                │
                └── UI Components (charts, table, cards, insights)
```

> **Key design decision**: The in-memory `transactionStore` inside `financeApi.js` acts as the single source of truth during the session. It starts as a copy of `mockData.js` and mutates on every `POST`/`PUT`/`DELETE` call — meaning **data persists for the entire browser session** without a backend.

---

## 🔌 API Reference (Mock)

All functions are in `src/api/financeApi.js` and return `Promise<{ data: ... }>`.

### Transactions

| Function | Simulates | Description |
|----------|-----------|-------------|
| `getTransactions(filters)` | `GET /api/transactions` | Returns filtered, sorted transaction array |
| `createTransaction(payload)` | `POST /api/transactions` | Adds transaction, returns new object with generated ID |
| `updateTransaction(id, payload)` | `PUT /api/transactions/:id` | Mutates existing transaction |
| `deleteTransaction(id)` | `DELETE /api/transactions/:id` | Removes transaction from store |

### Analytics

| Function | Simulates | Description |
|----------|-----------|-------------|
| `getSummary()` | `GET /api/summary` | Total balance, monthly income/expense, % change |
| `getInsights()` | `GET /api/insights` | 4 auto-generated insight cards |
| `getBalanceTrend()` | `GET /api/charts/trend` | Last 6 months Income/Expense/Balance |
| `getCategoryBreakdown()` | `GET /api/charts/breakdown` | Current month spend per category |

### Filter Object Shape

```js
{
  type:      "all" | "income" | "expense",
  category:  "all" | "Food" | "Salary" | ...
  search:    "string",
  sortBy:    "date" | "amount",
  sortOrder: "asc" | "desc"
}
```

---

## 🗄️ State Management

The app uses **React Context API + `useReducer`** — a clean, scalable alternative to Redux for this scope.

### State Shape

```js
{
  role:          "viewer" | "admin",
  transactions:  Transaction[],
  filters:       FilterObject,
  summary:       SummaryObject | null,
  insights:      InsightCard[],
  trendData:     MonthPoint[],
  breakdownData: CategoryPoint[],
  loading: {
    transactions: boolean,
    summary:      boolean,
    insights:     boolean,
    charts:       boolean,
  },
  error: string | null,
}
```

### Reducer Actions

| Action Type | Payload | Effect |
|---|---|---|
| `SET_ROLE` | `"viewer" \| "admin"` | Switches RBAC mode |
| `SET_TRANSACTIONS` | `Transaction[]` | Replaces transaction list |
| `ADD_TRANSACTION` | `Transaction` | Prepends to list |
| `UPDATE_TRANSACTION` | `Transaction` | Replaces matching item by ID |
| `DELETE_TRANSACTION` | `string` (id) | Removes item by ID |
| `SET_FILTERS` | `Partial<FilterObject>` | Merges filter changes → triggers re-fetch |
| `SET_SUMMARY` | `SummaryObject` | Updates KPI cards |
| `SET_INSIGHTS` | `InsightCard[]` | Updates insight panel |
| `SET_TREND` | `MonthPoint[]` | Updates area chart |
| `SET_BREAKDOWN` | `CategoryPoint[]` | Updates donut chart |
| `SET_LOADING` | `Partial<LoadingObject>` | Granular loading states |
| `SET_ERROR` | `string` | Error display |

---

## 🎨 Design System

All design tokens are CSS custom properties in `src/index.css`:

```css
--bg-base:       #080810    /* Page background */
--bg-surface:    #0f0f1a    /* Sidebar / card surface */
--bg-elevated:   #14142a    /* Modal / dropdown */
--accent-blue:   #6366f1    /* Primary / Admin */
--accent-green:  #10b981    /* Income / Positive */
--accent-rose:   #f43f5e    /* Expense / Danger */
--accent-amber:  #f59e0b    /* Warning */
--accent-purple: #8b5cf6    /* Gradient pair */
```

**Typography**: `Outfit` (headings) + `Inter` (body) via Google Fonts  
**Glass effect**: `backdrop-filter: blur(12px)` + `rgba(255,255,255,0.03)` background

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| Vite | 8 | Build tool + dev server |
| Tailwind CSS | 4 | Utility classes + PostCSS pipeline |
| React Router | 7 | Client-side routing |
| Recharts | 2 | Area, Pie chart components |
| Framer Motion | 12 | Animations & transitions |
| Lucide React | latest | Icon library |

---

## 📦 Scripts

```bash
npm run dev       # Start development server (http://localhost:5173)
npm run build     # Build for production → dist/
npm run preview   # Preview production build locally
npm run lint      # Run ESLint
```

---

## 🧑‍💻 Design Decisions

### Why Context API instead of Redux/Zustand?
The app state is centralized but not deeply nested. `useReducer` gives all the benefits of predictable state updates and action tracing without an extra dependency. For a project of this scale, Context + useReducer is the optimal choice.

### Why a Mock API layer instead of directly mutating state?
Separating `financeApi.js` from the components means:
1. **No component re-writes** if a real backend is added later — just change the API functions.
2. **Realistic async UX** — loading states and skeleton loaders work the same way a real app would.
3. **Testability** — the API layer can be mocked independently in unit tests.

### Why Vanilla CSS + Tailwind tokens over a component library?
A component library (MUI, Chakra) enforces its own design language. Building our own design system gives full control over the "Premium Dark Glass" aesthetic without fighting overrides.

---

## 🗺️ Future Improvements

- [ ] LocalStorage persistence — survive page refresh
- [ ] Date range filter (from / to picker)
- [ ] Monthly budget targets with progress bars
- [ ] Dark / Light theme toggle
- [ ] Paginated transaction table for large datasets
- [ ] Real backend integration (Express / Supabase)
- [ ] Unit tests with Vitest + React Testing Library

---

## 📝 License

MIT © 2026 — Built as a frontend assignment submission.
