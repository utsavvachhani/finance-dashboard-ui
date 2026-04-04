# Redesigned Implementation Plan: Finance Dashboard UI (Tailwind + Context API)

This redesigned plan follows the recommended stack and folder structure to build a high-fidelity, professional Finance Dashboard. The focus is on clean UI, modular components, and simulated role-based access.

## 1. Technology Stack
- **Core**: React 18+ with Vite (SWC)
- **Styling**: **Tailwind CSS** (Configured with custom HSL variables for a premium "Glassmorphism" look)
- **Icons**: Lucide-React
- **Charts**: **Recharts** (Customized with gradients and animations)
- **State Management**: **React Context API** (Simulating global store)
- **Animations**: Framer Motion (Subtle micro-interactions)

---

## 2. Professional Directory Structure
```
src/
├── components/          # Reusable UI primitives
│   ├── ui/             # Glass buttons, inputs, cards
│   ├── cards/          # Metric summary cards
│   ├── charts/         # Recharts wrappers (Area, Pie)
│   ├── transactions/   # Table, Filters, Search
│   └── insights/       # Data-driven insight panels
├── pages/               # Main view containers
│   └── Dashboard.jsx
├── context/             # State management
│   └── AppContext.jsx
├── data/                # Mock datasets
│   └── mockData.js
├── utils/               # Formatting, calculations, helpers
│   └── helpers.js
├── App.jsx
└── main.jsx
```

---

## 3. Visual Design System (Premium Aesthetic)
- **Theme**: Dark Mode by default (`bg-[#0a0a0c]`).
- **Surface**: Glassmorphism cards with `backdrop-blur-xl` and thin borders (`ring-1 ring-white/10`).
- **Accents**: 
  - Income: Emerald-400 (Success)
  - Expense: Rose-400 (Danger)
  - Primary: Cobalt-500 (Vibrant blue)
- **Typography**: Inter (UI) and Outfit (Headers).

---

## 4. Key Feature Logic

### A. Dashboard Overview
- **Summary Cards**: `Total Balance`, `Monthly Income`, `Monthly Expenses`.
- **Primary Chart**: `Balance Trend` (Area Chart with linear gradient fill).
- **Secondary Chart**: `Spending Breakdown` (Pie/Donut Chart with rounded corners).

### B. Transactions Engine
- **Filtering**: Real-time filtering by `Type` (Income/Expense/All) and `Category`.
- **Search**: Fuzzy search across descriptions and amounts.
- **Sorting**: Multi-column sorting (Date, Amount).

### C. Role-Based Simulator (RBAC)
- **Viewer Role**: Read-only state. "Add Transaction" buttons are hidden/disabled; edit actions are restricted.
- **Admin Role**: Full access to the "Add Transaction" modal and data modification.
- **Toggle**: A professional "Switch Profile" component in the navbar.

### D. Automated Insights
- Logic to scan `mockData.js` and extract:
  - Top spending category.
  - Percentage change vs previous month.
  - Unusual spending alerts (e.g., "Entertainment spending is higher than average").

---

## 5. Implementation Roadmap

### Phase 1: Environment & Foundation
- Initialize Vite + Tailwind.
- Setup `AppContext.jsx` and `mockData.js`.
- Construct the `Layout` wrapper with a Glass Sidebar.

### Phase 2: Analytics & Cards
- Implement `SummaryCard` components with micro-animations.
- Build the `Charts.jsx` components using Recharts.

### Phase 3: Transaction Management
- Create `TransactionTable` with built-in filtering/sorting logic.
- Implement the `FilterBar` and `SearchBox`.

### Phase 4: RBAC & Insights
- Add the `RoleSwitcher` in the navbar.
- Bind UI visibility to `role` state from Context.
- Create `InsightsPanel` for automated data summaries.

### Phase 5: Polish & Deployment
- Responsive design audit (Mobile/Tablet optimization).
- Final UI polish (Transitions, shadows, gradients).
- Preparing README for submission.
