import { createContext, useContext, useReducer, useCallback } from "react";

const AppContext = createContext(null);

// ─── Initial State ────────────────────────────────────────
const initialState = {
  role: "viewer",               // "viewer" | "admin"
  transactions: [],
  filters: {
    type: "all",
    category: "all",
    search: "",
    sortBy: "date",
    sortOrder: "desc",
  },
  summary: null,
  insights: [],
  trendData: [],
  breakdownData: [],
  loading: {
    transactions: false,
    summary: false,
    insights: false,
    charts: false,
  },
  error: null,
};

// ─── Reducer ──────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {
    case "SET_ROLE":
      return { ...state, role: action.payload };

    case "SET_LOADING":
      return { ...state, loading: { ...state.loading, ...action.payload } };

    case "SET_ERROR":
      return { ...state, error: action.payload };

    case "SET_TRANSACTIONS":
      return { ...state, transactions: action.payload };

    case "SET_SUMMARY":
      return { ...state, summary: action.payload };

    case "SET_INSIGHTS":
      return { ...state, insights: action.payload };

    case "SET_TREND":
      return { ...state, trendData: action.payload };

    case "SET_BREAKDOWN":
      return { ...state, breakdownData: action.payload };

    case "SET_FILTERS":
      return { ...state, filters: { ...state.filters, ...action.payload } };

    case "ADD_TRANSACTION":
      return { ...state, transactions: [action.payload, ...state.transactions] };

    case "UPDATE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
      };

    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };

    default:
      return state;
  }
}

// ─── Provider ─────────────────────────────────────────────
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const setRole = useCallback((role) => dispatch({ type: "SET_ROLE", payload: role }), []);
  const setFilters = useCallback((filters) => dispatch({ type: "SET_FILTERS", payload: filters }), []);

  return (
    <AppContext.Provider value={{ state, dispatch, setRole, setFilters }}>
      {children}
    </AppContext.Provider>
  );
}

// ─── Hook ─────────────────────────────────────────────────
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
