import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pencil, Trash2, Download } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { deleteTransaction } from "../../api/financeApi";
import { formatDate, amountWithSign, exportToCSV } from "../../utils/helpers";
import Skeleton from "../ui/Skeleton";

export default function TransactionTable({ transactions, loading, role, onEdit, page = 1, total = 0, limit = 50, onPageChange, onLimitChange }) {
  const { dispatch } = useApp();
  const [deleting, setDeleting] = useState(null);

  async function handleDelete(id) {
    setDeleting(id);
    try {
      await deleteTransaction(state.activeUser, id);
      dispatch({ type: "DELETE_TRANSACTION", payload: id });
    } finally {
      setDeleting(null);
    }
  }

  if (loading) {
    return (
      <div className="glass-card p-0 overflow-hidden w-full">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="flex items-center justify-between p-4 px-6 border-b border-slate-100 dark:border-white/5 last:border-b-0">
            <Skeleton className="h-4 w-24 shrink-0" />
            <Skeleton className="h-4 w-40 hidden sm:block mx-4 flex-1" />
            <Skeleton className="h-5 w-20 rounded-full" />
            <Skeleton className="h-5 w-16 mx-4 rounded-full" />
            <Skeleton className="h-4 w-20 shrink-0" />
          </div>
        ))}
      </div>
    );
  }

  if (!transactions?.length) {
    return (
      <div className="glass-card p-12 text-center text-slate-500 flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-full border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/5 flex items-center justify-center text-xl mb-2">🔍</div>
        <p className="text-sm font-medium">No transactions match your current filters.</p>
        <p className="text-xs">Try clearing the search or changing categories.</p>
      </div>
    );
  }

  return (
    <div className="glass-card p-0 overflow-hidden w-full bg-white dark:bg-white/[0.03]">
      {/* Table header + Export */}
      <div className="flex items-center justify-between p-4 px-6 border-b border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.01]">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-500 bg-slate-100 dark:bg-white/5 px-2.5 py-1 rounded-md">
          {total > 0 ? `${(page - 1) * limit + 1} - ${Math.min(page * limit, total)} of ${total} entries` : '0 entries'}
        </span>
        <button
          id="export-csv-btn"
          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border border-slate-200 dark:border-white/10 transition-all bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-indigo-300 dark:hover:border-indigo-500/50 hover:bg-slate-50 dark:hover:bg-indigo-500/10 hover:shadow-sm outline-none"
          onClick={() => exportToCSV(transactions)}
        >
          <Download size={14} /> Export to CSV
        </button>
      </div>

      <div className="overflow-x-auto w-full">
        <table className="w-full text-sm border-collapse min-w-[760px]">
          <thead>
            <tr className="bg-slate-50 dark:bg-white/[0.02]">
              <th className="text-left py-3.5 px-6 text-[0.7rem] font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase border-b border-slate-200 dark:border-white/5 whitespace-nowrap w-[120px]">Date</th>
              <th className="text-left py-3.5 px-6 text-[0.7rem] font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase border-b border-slate-200 dark:border-white/5 whitespace-nowrap">Description</th>
              <th className="text-left py-3.5 px-6 text-[0.7rem] font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase border-b border-slate-200 dark:border-white/5 whitespace-nowrap w-[140px]">Category</th>
              <th className="text-left py-3.5 px-6 text-[0.7rem] font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase border-b border-slate-200 dark:border-white/5 whitespace-nowrap w-[100px]">Type</th>
              <th className="text-right py-3.5 px-6 text-[0.7rem] font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase border-b border-slate-200 dark:border-white/5 whitespace-nowrap w-[120px]">Amount</th>
              {role === "admin" && <th className="text-right py-3.5 px-6 text-[0.7rem] font-bold tracking-wider text-slate-500 dark:text-slate-400 uppercase border-b border-slate-200 dark:border-white/5 whitespace-nowrap w-[100px]">Actions</th>}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {transactions.map((txn) => (
                <motion.tr
                  key={txn.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98, backgroundColor: 'rgba(244,63,94,0.1)' }}
                  className="border-b border-slate-100 dark:border-white/[0.03] hover:bg-slate-50 dark:hover:bg-white/[0.03] transition-colors last:border-b-0 group"
                >
                  <td className="py-4 px-6 text-[0.8rem] text-slate-500 dark:text-slate-400 font-medium whitespace-nowrap align-middle">
                    {formatDate(txn.date)}
                  </td>
                  <td className="py-4 px-6 text-[0.85rem] text-slate-800 dark:text-slate-200 font-medium align-middle">
                    <div className="max-w-[280px] truncate">{txn.description}</div>
                  </td>
                  <td className="py-4 px-6 align-middle">
                    <span className="px-2.5 py-1 rounded-md border border-slate-200 dark:border-white/5 bg-white dark:bg-white/5 text-[0.7rem] font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap">
                      {txn.category}
                    </span>
                  </td>
                  <td className="py-4 px-6 align-middle">
                    <span className={`px-2.5 py-1 rounded-md text-[0.65rem] font-bold uppercase tracking-wider whitespace-nowrap border ${
                      txn.type === 'income' 
                        ? 'bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20' 
                        : 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20'
                    }`}>
                      {txn.type}
                    </span>
                  </td>
                  <td className={`py-4 px-6 font-bold text-right text-[0.9rem] whitespace-nowrap font-outfit align-middle tracking-wide ${
                    txn.type === 'income' ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                  }`}>
                    {amountWithSign(txn.amount, txn.type)}
                  </td>
                  {role === "admin" && (
                    <td className="py-4 px-6 text-right whitespace-nowrap align-middle">
                      <div className="flex items-center justify-end gap-1.5 opacity-40 group-hover:opacity-100 transition-opacity">
                        <button
                          className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-500/50 hover:bg-slate-50 dark:hover:bg-indigo-500/10 transition-all cursor-pointer outline-none"
                          aria-label="Edit"
                          onClick={() => onEdit?.(txn)}
                        >
                          <Pencil size={13} />
                        </button>
                        <button
                          className="inline-flex items-center justify-center w-7 h-7 rounded-md border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-500 dark:text-slate-400 hover:bg-rose-50 dark:hover:bg-rose-500/15 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-300 dark:hover:border-rose-500/40 transition-all cursor-pointer disabled:opacity-30 disabled:cursor-wait outline-none"
                          aria-label="Delete"
                          disabled={deleting === txn.id}
                          onClick={() => handleDelete(txn.id)}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  )}
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {total > 0 && (
        <div className="flex flex-wrap items-center justify-between px-6 py-4 border-t border-slate-100 dark:border-white/5 bg-slate-50/50 dark:bg-white/[0.01] gap-3">
          <div className="flex items-center gap-4">
            <span className="text-xs text-slate-500 font-medium whitespace-nowrap">Page {page} of {Math.ceil(total / limit) || 1}</span>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">Rows:</span>
              <select 
                value={limit} 
                onChange={(e) => onLimitChange?.(Number(e.target.value))}
                className="bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 rounded-md text-xs py-1 pl-2 pr-6 outline-none cursor-pointer hover:bg-slate-50 dark:hover:bg-white/10 transition-colors appearance-none"
                style={{ backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%2394a3b8' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3E%3C/svg%3E\")", backgroundPosition: "right 0.2rem center", backgroundRepeat: "no-repeat", backgroundSize: "1.2em 1.2em" }}
              >
                {[50, 100, 250, 400, 500].map(opt => <option key={opt} value={opt} className="bg-white dark:bg-[#1a1a2e]">{opt}</option>)}
              </select>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              disabled={page === 1}
              onClick={() => onPageChange(page - 1)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed transition-colors outline-none"
            >
              Previous
            </button>
            <button
              disabled={page >= Math.ceil(total / limit) || total === 0}
              onClick={() => onPageChange(page + 1)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-white/10 bg-white dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed transition-colors outline-none"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
