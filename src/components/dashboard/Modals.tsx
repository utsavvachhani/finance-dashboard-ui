"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, AlertTriangle } from "lucide-react";
import { useDashboardStore } from "@/store/dashboardStore";
import { TransactionCategory, TransactionType } from "@/types";
import { cn } from "@/lib/utils";

const CATEGORIES: TransactionCategory[] = [
  "Food & Dining", "Salary", "Rent", "Shopping",
  "Transport", "Healthcare", "Entertainment", "Utilities", "Investment", "Other",
];

const BACKDROP = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};
const MODAL = {
  initial: { opacity: 0, scale: 0.92, y: 20 },
  animate: { opacity: 1, scale: 1, y: 0 },
  exit: { opacity: 0, scale: 0.92, y: 20 },
  transition: { type: "spring" as const, damping: 22, stiffness: 200 },
};

// ─── Add Transaction Modal ─────────────────────────────────────────────────────
export function AddTransactionModal() {
  const { showAddModal, setShowAddModal, addTransaction } = useDashboardStore();
  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "debit" as TransactionType,
    category: "Food & Dining" as TransactionCategory,
    description: "",
    date: new Date().toISOString().split("T")[0],
    avatar: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.title.trim()) e.title = "Title is required";
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) e.amount = "Valid amount required";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    addTransaction({
      title: form.title.trim(),
      amount: Number(form.amount),
      type: form.type,
      category: form.category,
      description: form.description.trim(),
      date: form.date,
      avatar: form.avatar.trim().charAt(0).toUpperCase() || form.title.charAt(0).toUpperCase(),
    });
    setShowAddModal(false);
    setForm({ title: "", amount: "", type: "debit", category: "Food & Dining", description: "", date: new Date().toISOString().split("T")[0], avatar: "" });
    setErrors({});
  };

  return (
    <AnimatePresence>
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div {...BACKDROP} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
          <motion.div {...MODAL} className="relative glass-card rounded-2xl p-6 w-full max-w-lg z-10 shadow-card">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center">
                  <Plus className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h2 className="font-semibold text-text-primary">Add Transaction</h2>
                  <p className="text-xs text-muted">Fill in transaction details</p>
                </div>
              </div>
              <button onClick={() => setShowAddModal(false)} className="p-1.5 rounded-lg hover:bg-surface-2 text-muted hover:text-text-primary transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Title */}
              <div>
                <label className="text-xs font-medium text-text-secondary mb-1.5 block">Title *</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder="e.g. Monthly Salary"
                  className={cn(
                    "w-full px-3.5 py-2.5 bg-surface-2 border rounded-xl text-sm text-text-primary placeholder:text-muted focus:outline-none focus:ring-1 transition-all",
                    errors.title ? "border-danger/50 focus:ring-danger/20" : "border-border focus:border-primary/50 focus:ring-primary/20"
                  )}
                />
                {errors.title && <p className="text-xs text-danger mt-1">{errors.title}</p>}
              </div>

              {/* Amount + Type */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-text-secondary mb-1.5 block">Amount *</label>
                  <input
                    type="number"
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                    placeholder="0.00"
                    min="0"
                    step="0.01"
                    className={cn(
                      "w-full px-3.5 py-2.5 bg-surface-2 border rounded-xl text-sm text-text-primary placeholder:text-muted focus:outline-none focus:ring-1 transition-all",
                      errors.amount ? "border-danger/50 focus:ring-danger/20" : "border-border focus:border-primary/50 focus:ring-primary/20"
                    )}
                  />
                  {errors.amount && <p className="text-xs text-danger mt-1">{errors.amount}</p>}
                </div>
                <div>
                  <label className="text-xs font-medium text-text-secondary mb-1.5 block">Type</label>
                  <div className="flex gap-2">
                    {(["credit", "debit"] as TransactionType[]).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setForm({ ...form, type: t })}
                        className={cn(
                          "flex-1 py-2.5 rounded-xl text-xs font-semibold transition-all border",
                          form.type === t && t === "credit"
                            ? "bg-success/15 text-success border-success/30"
                            : form.type === t && t === "debit"
                              ? "bg-danger/15 text-danger border-danger/30"
                              : "bg-surface-2 text-muted border-border hover:border-border-2"
                        )}
                      >
                        {t.charAt(0).toUpperCase() + t.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Category + Date */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-text-secondary mb-1.5 block">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value as TransactionCategory })}
                    className="w-full px-3.5 py-2.5 bg-surface-2 border border-border rounded-xl text-sm text-text-primary focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all appearance-none"
                  >
                    {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-text-secondary mb-1.5 block">Date</label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-surface-2 border border-border rounded-xl text-sm text-text-primary focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="text-xs font-medium text-text-secondary mb-1.5 block">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Optional note..."
                  rows={2}
                  className="w-full px-3.5 py-2.5 bg-surface-2 border border-border rounded-xl text-sm text-text-primary placeholder:text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all resize-none"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-surface-2 hover:bg-surface-3 text-text-secondary border border-border transition-all">
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-primary hover:bg-primary-hover text-white shadow-glow-sm hover:shadow-glow transition-all">
                  Add Transaction
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// ─── Delete Confirm Modal ──────────────────────────────────────────────────────
export function DeleteConfirmModal() {
  const { showDeleteId, setShowDeleteId, deleteTransaction } = useDashboardStore();

  const handleDelete = () => {
    if (showDeleteId) {
      deleteTransaction(showDeleteId);
      setShowDeleteId(null);
    }
  };

  return (
    <AnimatePresence>
      {showDeleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div {...BACKDROP} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowDeleteId(null)} />
          <motion.div {...MODAL} className="relative glass-card rounded-2xl p-6 w-full max-w-sm z-10 shadow-card">
            <div className="flex flex-col items-center text-center gap-4">
              <div className="w-14 h-14 rounded-full bg-danger/10 border border-danger/20 flex items-center justify-center">
                <AlertTriangle className="w-7 h-7 text-danger" />
              </div>
              <div>
                <h2 className="font-semibold text-text-primary text-lg">Delete Transaction</h2>
                <p className="text-sm text-muted mt-1">This action cannot be undone. The transaction will be permanently removed.</p>
              </div>
              <div className="flex gap-3 w-full pt-2">
                <button onClick={() => setShowDeleteId(null)} className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-surface-2 hover:bg-surface-3 text-text-secondary border border-border transition-all">
                  Cancel
                </button>
                <button onClick={handleDelete} className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-danger hover:bg-danger/80 text-white shadow-glow-danger transition-all">
                  Delete
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
