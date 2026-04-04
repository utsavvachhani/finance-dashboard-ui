import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pencil, Trash2, Download } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { deleteTransaction } from "../../api/financeApi";
import { formatDate, formatCurrency, amountWithSign, typeColor, exportToCSV } from "../../utils/helpers";
import Skeleton from "../ui/Skeleton";

export default function TransactionTable({ transactions, loading, role }) {
  const { dispatch } = useApp();
  const [editTarget, setEditTarget] = useState(null);   // id being edited
  const [deleting, setDeleting]     = useState(null);

  async function handleDelete(id) {
    setDeleting(id);
    try {
      await deleteTransaction(id);
      dispatch({ type: "DELETE_TRANSACTION", payload: id });
    } finally {
      setDeleting(null);
    }
  }

  if (loading) {
    return (
      <div className="glass-card txn-card">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="txn-row txn-row--skeleton">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-20" />
          </div>
        ))}
      </div>
    );
  }

  if (!transactions?.length) {
    return (
      <div className="glass-card txn-card txn-card--empty">
        <p>No transactions match your filters.</p>
      </div>
    );
  }

  return (
    <div className="glass-card txn-card">
      {/* Table header + Export */}
      <div className="txn-card__toolbar">
        <span className="txn-card__count">{transactions.length} transactions</span>
        {role === "admin" && (
          <button
            id="export-csv-btn"
            className="btn btn--ghost btn--sm"
            onClick={() => exportToCSV(transactions)}
          >
            <Download size={14} /> Export CSV
          </button>
        )}
      </div>

      <div className="txn-table-wrapper">
        <table className="txn-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Category</th>
              <th>Type</th>
              <th className="text-right">Amount</th>
              {role === "admin" && <th className="text-right">Actions</th>}
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {transactions.map((txn) => (
                <motion.tr
                  key={txn.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="txn-row"
                >
                  <td className="txn-date">{formatDate(txn.date)}</td>
                  <td className="txn-desc">{txn.description}</td>
                  <td>
                    <span className="txn-category">{txn.category}</span>
                  </td>
                  <td>
                    <span className={`txn-type-badge txn-type-badge--${txn.type}`}>
                      {txn.type}
                    </span>
                  </td>
                  <td className={`txn-amount ${typeColor(txn.type)}`}>
                    {amountWithSign(txn.amount, txn.type)}
                  </td>
                  {role === "admin" && (
                    <td className="txn-actions">
                      <button
                        className="icon-btn"
                        aria-label="Edit"
                        onClick={() => setEditTarget(txn)}
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        className="icon-btn icon-btn--danger"
                        aria-label="Delete"
                        disabled={deleting === txn.id}
                        onClick={() => handleDelete(txn.id)}
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  )}
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
}
