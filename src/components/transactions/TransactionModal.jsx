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

  const [open,     setOpen]     = useState(!isEditing);   // standalone add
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
      // Reset category when type changes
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
        const res = await updateTransaction(initialData.id, form);
        dispatch({ type: "UPDATE_TRANSACTION", payload: res.data });
      } else {
        const res = await createTransaction(form);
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
      {/* Floating Add button — only shown when standalone (not editing) */}
      {!isEditing && (
        <button
          id="add-transaction-btn"
          className="fab"
          onClick={() => setOpen(true)}
          aria-label="Add transaction"
        >
          <Plus size={22} />
        </button>
      )}

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              className="modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
            />

            {/* Modal */}
            <motion.div
              className="modal"
              role="dialog"
              aria-modal="true"
              aria-label={isEditing ? "Edit Transaction" : "Add Transaction"}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
            >
              <div className="modal__header">
                <h2 className="modal__title">
                  {isEditing ? "✏️ Edit Transaction" : "➕ Add Transaction"}
                </h2>
                <button className="modal__close" onClick={handleClose} aria-label="Close">
                  <X size={18} />
                </button>
              </div>

              <form className="modal__form" onSubmit={handleSubmit}>
                {error && <p className="form-error">{error}</p>}

                {/* Type toggle */}
                <div className="form-group form-group--row">
                  <label className="form-label">Type</label>
                  <div className="type-toggle">
                    {["income", "expense"].map((t) => (
                      <button
                        key={t}
                        type="button"
                        className={`type-btn type-btn--${t} ${form.type === t ? "type-btn--active" : ""}`}
                        onClick={() => setForm((f) => ({ ...f, type: t, category: "" }))}
                      >
                        {t === "income" ? "📈 Income" : "📉 Expense"}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="modal-date">Date</label>
                  <input
                    id="modal-date" name="date" type="date"
                    className="form-input"
                    value={form.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="modal-amount">Amount (₹)</label>
                  <input
                    id="modal-amount" name="amount" type="number"
                    min="1" placeholder="e.g. 5000"
                    className="form-input"
                    value={form.amount}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="modal-category">Category</label>
                  <select
                    id="modal-category" name="category"
                    className="form-input"
                    value={form.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select category</option>
                    {CATEGORIES[form.type].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="modal-desc">Description</label>
                  <input
                    id="modal-desc" name="description" type="text"
                    placeholder="Short note about this transaction"
                    className="form-input"
                    value={form.description}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button
                  id="modal-submit-btn"
                  type="submit"
                  className="btn btn--primary btn--full"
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
