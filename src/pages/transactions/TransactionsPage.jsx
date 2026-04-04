import { useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { getTransactions } from "../../api/financeApi";
import TransactionTable   from "../../components/transactions/TransactionTable";
import FilterBar          from "../../components/transactions/FilterBar";
import TransactionModal   from "../../components/transactions/TransactionModal";

export default function TransactionsPage() {
  const { state, dispatch } = useApp();

  // Re-fetch whenever filters change
  useEffect(() => {
    async function load() {
      dispatch({ type: "SET_LOADING", payload: { transactions: true } });
      try {
        const res = await getTransactions(state.filters);
        dispatch({ type: "SET_TRANSACTIONS", payload: res.data });
      } catch (e) {
        dispatch({ type: "SET_ERROR", payload: e.message });
      } finally {
        dispatch({ type: "SET_LOADING", payload: { transactions: false } });
      }
    }
    load();
  }, [state.filters, dispatch]);

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Transactions</h1>
        <p className="page-subtitle">Manage and explore all your financial activity</p>
      </div>

      <FilterBar />

      <TransactionTable
        transactions={state.transactions}
        loading={state.loading.transactions}
        role={state.role}
      />

      {/* Admin-only: Add Transaction Modal rendered here at page level */}
      {state.role === "admin" && <TransactionModal />}
    </div>
  );
}
