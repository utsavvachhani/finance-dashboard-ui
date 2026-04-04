import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import { getTransactions } from "../../api/financeApi";
import TransactionTable   from "../../components/transactions/TransactionTable";
import FilterBar          from "../../components/transactions/FilterBar";
import TransactionModal   from "../../components/transactions/TransactionModal";

export default function TransactionsPage() {
  const { state, dispatch } = useApp();
  const [editTarget, setEditTarget] = useState(null);
  
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [limit, setLimit] = useState(50);

  // Reset page to 1 when filters, active user, or limit change
  useEffect(() => {
    setPage(1);
  }, [state.filters, state.activeUser, limit]);

  useEffect(() => {
    async function load() {
      dispatch({ type: "SET_LOADING", payload: { transactions: true } });
      try {
        const res = await getTransactions(state.activeUser, { ...state.filters, page, limit });
        dispatch({ type: "SET_TRANSACTIONS", payload: res.data });
        setTotal(res.total);
      } catch (e) {
        dispatch({ type: "SET_ERROR", payload: e.message });
      } finally {
        dispatch({ type: "SET_LOADING", payload: { transactions: false } });
      }
    }
    load();
  }, [state.activeUser, state.filters, page, limit, dispatch]);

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
        page={page}
        total={total}
        limit={limit}
        onPageChange={setPage}
        onLimitChange={setLimit}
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
