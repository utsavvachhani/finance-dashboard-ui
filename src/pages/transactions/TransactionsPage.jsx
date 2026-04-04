import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import { getTransactions } from "../../api/financeApi";
import TransactionTable   from "../../components/transactions/TransactionTable";
import FilterBar          from "../../components/transactions/FilterBar";
import TransactionModal   from "../../components/transactions/TransactionModal";

export default function TransactionsPage() {
  const { state, dispatch } = useApp();
  const [editTarget, setEditTarget] = useState(null);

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
    <>
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold font-outfit tracking-tight text-slate-900 dark:text-slate-100">Transactions</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Manage and explore all your financial activity</p>
      </div>

      <FilterBar />

      <TransactionTable
        transactions={state.transactions}
        loading={state.loading.transactions}
        role={state.role}
        onEdit={(txn) => setEditTarget(txn)}
      />

      {state.role === "admin" && (
        <TransactionModal 
          initialData={editTarget} 
          onClose={() => setEditTarget(null)} 
        />
      )}
    </>
  );
}
