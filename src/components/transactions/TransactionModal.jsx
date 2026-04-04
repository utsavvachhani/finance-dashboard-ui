import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus } from "lucide-react";
import { useApp } from "../../context/AppContext";
import { createTransaction, updateTransaction } from "../../api/financeApi";
import { CATEGORIES } from "../../data/mockData";

const EMPTY_FORM = {
  date:        new Date().toISOString().slice(0, 10),
  amount:      "",
  category:    "",
  type:        "expense",
  description: "",
};

export default function TransactionModal({ initialData, onClose }) {
  const { dispatch } = useApp();
  const isEditing = !!initialData?.id;

  const [open,     setOpen]     = useState(!isEditing);
  const [form,     setForm]     = useState(initialData ?? EMPTY_FORM);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState(null);

  const handleClose = () => {
    setOpen(false);
    setForm(EMPTY_FORM);
    setError(null);
    onClose?.();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({
      ...f,
      [name]: value,
      ...(name === "type" ? { category: "" } : {}),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.date || !form.amount || !form.category || !form.description) {
      setError("All fields are required.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      if (isEditing) {
        const res = await updateTransaction(state.activeUser, initialData.id, form);
        dispatch({ type: "UPDATE_TRANSACTION", payload: res.data });
      } else {
        const res = await createTransaction(state.activeUser, form);
        dispatch({ type: "ADD_TRANSACTION", payload: res.data });
      }
      handleClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!isEditing && (
        <button
          id="add-transaction-btn"
          className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-white border-0 cursor-pointer z-[100] flex items-center justify-center shadow-xl shadow-indigo-500/30 hover:scale-110 hover:shadow-indigo-500/50 transition-all duration-300"
          onClick={() => setOpen(true)}
          aria-label="Add transaction"
        >
          <Plus size={24} strokeWidth={2.5} />
        </button>
      )}

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 bg-slate-900/20 dark:bg-black/60 backdrop-blur-sm z-[200]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleClose}
            />

            <motion.div
              className="fixed inset-0 m-auto w-[92%] max-w-md h-fit max-h-[90vh] overflow-y-auto bg-white dark:bg-[#14142a] border border-slate-200 dark:border-white/10 rounded-2xl z-[300] p-7 shadow-2xl dark:shadow-[0_25px_60px_rgba(0,0,0,0.5)]"
              role="dialog"
              aria-modal="true"
              aria-label={isEditing ? "Edit Transaction" : "Add Transaction"}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              transition={{ duration: 0.3, type: "spring", bounce: 0.3 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold font-outfit text-slate-900 dark:text-slate-50">
                  {isEditing ? "✏️ Edit Transaction" : "➕ Add Transaction"}
                </h2>
                <button 
                  className="w-8 h-8 rounded-lg bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors cursor-pointer outline-none dark:hover:bg-white/10" 
                  onClick={handleClose} 
                  aria-label="Close"
                >
                  <X size={18} />
                </button>
              </div>

              <form className="flex flex-col gap-4.5" onSubmit={handleSubmit}>
                {error && <p className="text-sm text-rose-600 dark:text-rose-500 py-2.5 px-3 bg-rose-50 border border-rose-200 dark:bg-rose-500/10 dark:border-rose-500/20 rounded-lg">{error}</p>}

                <div className="flex flex-col gap-2">
                  <label className="text-xs text-slate-500 dark:text-slate-400 font-bold tracking-wider uppercase ml-1">Type</label>
                  <div className="flex gap-2.5 w-full">
                    {["income", "expense"].map((t) => (
                      <button
                        key={t}
                        type="button"
                        className={`flex-1 p-2.5 rounded-xl text-sm font-semibold border-2 cursor-pointer transition-all ${
                          form.type === t 
                            ? (t === 'income' ? 'bg-emerald-50 text-emerald-700 border-emerald-300 shadow-[0_4px_10px_rgba(16,185,129,0.1)] dark:bg-emerald-500/15 dark:text-emerald-400 dark:border-emerald-500/40 dark:shadow-[0_0_15px_rgba(16,185,129,0.1)]' : 'bg-rose-50 text-rose-700 border-rose-300 shadow-[0_4px_10px_rgba(244,63,94,0.1)] dark:bg-rose-500/15 dark:text-rose-400 dark:border-rose-500/40 dark:shadow-[0_0_15px_rgba(244,63,94,0.1)]')
                            : 'bg-slate-50 text-slate-500 border-slate-200 hover:border-slate-300 hover:text-slate-700 dark:bg-white/5 dark:text-slate-400 dark:border-transparent dark:hover:border-white/10 dark:hover:text-slate-300 dark:hover:bg-white/10'
                        }`}
                        onClick={() => setForm((f) => ({ ...f, type: t, category: "" }))}
                      >
                        {t === "income" ? "📈 Income" : "📉 Expense"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs text-slate-500 dark:text-slate-400 font-bold tracking-wider uppercase ml-1" htmlFor="modal-date">Date</label>
                  <input
                    id="modal-date" name="date" type="date"
                    className="w-full bg-slate-50 border border-slate-200 dark:bg-white/[0.03] dark:border-white/10 rounded-xl py-3 px-4 text-sm text-slate-900 dark:text-slate-100 outline-none transition-all focus:border-indigo-500 focus:bg-white dark:focus:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/5"
                    value={form.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs text-slate-500 dark:text-slate-400 font-bold tracking-wider uppercase ml-1" htmlFor="modal-amount">Amount (₹)</label>
                  <input
                    id="modal-amount" name="amount" type="number"
                    min="1" placeholder="e.g. 5000"
                    className="w-full bg-slate-50 border border-slate-200 dark:bg-white/[0.03] dark:border-white/10 rounded-xl py-3 px-4 text-sm text-slate-900 dark:text-slate-100 outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:border-indigo-500 focus:bg-white dark:focus:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/5"
                    value={form.amount}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs text-slate-500 dark:text-slate-400 font-bold tracking-wider uppercase ml-1" htmlFor="modal-category">Category</label>
                  <select
                    id="modal-category" name="category"
                    className="w-full bg-slate-50 border border-slate-200 dark:bg-white/[0.03] dark:border-white/10 rounded-xl py-3 px-4 text-sm text-slate-900 dark:text-slate-100 outline-none transition-all cursor-pointer focus:border-indigo-500 focus:bg-white dark:focus:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/5 [&>option]:bg-white dark:[&>option]:bg-[#14142a]"
                    value={form.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>Select category</option>
                    {CATEGORIES[form.type].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs text-slate-500 dark:text-slate-400 font-bold tracking-wider uppercase ml-1" htmlFor="modal-desc">Description</label>
                  <input
                    id="modal-desc" name="description" type="text"
                    placeholder="Short note about this transaction"
                    className="w-full bg-slate-50 border border-slate-200 dark:bg-white/[0.03] dark:border-white/10 rounded-xl py-3 px-4 text-sm text-slate-900 dark:text-slate-100 outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:border-indigo-500 focus:bg-white dark:focus:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/5"
                    value={form.description}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  id="modal-submit-btn"
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-[0.95rem] font-bold cursor-pointer border-0 bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:opacity-90 transition-opacity mt-4 shadow-lg shadow-indigo-500/20"
                  disabled={loading}
                >
                  {loading ? "Saving…" : isEditing ? "Save Changes" : "Add Transaction"}
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
