"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Filter, Plus, Trash2, ChevronLeft, ChevronRight, Lock } from "lucide-react";
import { useDashboardStore } from "@/store/dashboardStore";
import { Transaction, TransactionCategory } from "@/types";
import { formatCurrency, formatDate, cn } from "@/lib/utils";
import { EmptyState } from "@/components/ui/EmptyState";

const CATEGORIES: (TransactionCategory | "All")[] = [
  "All", "Salary", "Food & Dining", "Rent", "Shopping",
  "Transport", "Healthcare", "Entertainment", "Utilities", "Investment", "Other",
];

function StatusBadge({ type }: { type: Transaction["type"] }) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold",
      type === "credit" ? "badge-credit" : "badge-debit"
    )}>
      <span className={cn("w-1.5 h-1.5 rounded-full", type === "credit" ? "bg-success" : "bg-danger")} />
      {type === "credit" ? "Credit" : "Debit"}
    </span>
  );
}

function AvatarCircle({ char, type }: { char: string; type: Transaction["type"] }) {
  return (
    <div className={cn(
      "w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0",
      type === "credit"
        ? "bg-success/15 text-success border border-success/20"
        : "bg-danger/15 text-danger border border-danger/20"
    )}>
      {char}
    </div>
  );
}

export function TransactionTable({ className }: { className?: string }) {
  const {
    searchQuery, setSearchQuery,
    selectedCategory, setSelectedCategory,
    currentPage, setCurrentPage,
    itemsPerPage, role,
    setShowAddModal, setShowDeleteId,
    getFilteredTransactions,
  } = useDashboardStore();

  const filtered = getFilteredTransactions();
  const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.55, duration: 0.6 }}
      className={cn("glass-card rounded-2xl overflow-hidden h-full flex flex-col", className)}
    >
      {/* Header */}
      <div className="p-5 border-b border-border space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold text-text-primary">Transactions</h2>
            <p className="text-xs text-muted mt-0.5">{filtered.length} records found</p>
          </div>

          {/* Add button */}
          <div className="relative group">
            <button
              onClick={() => role === "admin" && setShowAddModal(true)}
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200",
                role === "admin"
                  ? "bg-primary hover:bg-primary-hover text-white shadow-glow-sm hover:shadow-glow"
                  : "bg-surface-2 text-muted cursor-not-allowed opacity-60"
              )}
            >
              {role !== "admin" && <Lock className="w-3 h-3" />}
              <Plus className="w-3.5 h-3.5" />
              Add Transaction
            </button>
            {role !== "admin" && (
              <div className="absolute bottom-full right-0 mb-2 hidden group-hover:block z-10">
                <div className="bg-surface-3 border border-border rounded-lg px-3 py-2 text-xs text-danger whitespace-nowrap shadow-card">
                  🔒 Unauthorized — Admin only
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Search + Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
            <input
              type="text"
              placeholder="Search transactions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 bg-surface-2 border border-border rounded-xl text-sm text-text-primary placeholder:text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as TransactionCategory | "All")}
              className="pl-8 pr-8 py-2.5 bg-surface-2 border border-border rounded-xl text-sm text-text-primary focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all appearance-none cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table body - Now grows to fill space and pins pagination to bottom */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {paginated.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
             <EmptyState />
          </div>
        ) : (
          <div className="divide-y divide-border/50 flex-1 overflow-y-auto">
            <AnimatePresence mode="wait">
              {paginated.map((tx, i) => (
                <motion.div
                  key={tx.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ delay: i * 0.04, duration: 0.3 }}
                  className="flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3.5 hover:bg-surface-2/50 transition-colors group"
                >
                  {/* Avatar */}
                  <AvatarCircle char={tx.avatar} type={tx.type} />
  
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-bold text-text-primary truncate">{tx.title}</span>
                    <span className="text-[10px] text-muted hidden md:inline truncate py-0.5 px-2 bg-white/5 rounded-full border border-white/5">
                      {tx.category}
                    </span>
                  </div>
                  <div className="text-[10px] text-muted mt-0.5 font-medium uppercase tracking-wider">{formatDate(tx.date)}</div>
                </div>
  
                  {/* Badge */}
                  <StatusBadge type={tx.type} />
  
                  {/* Amount */}
                  <div className={cn(
                    "text-sm font-bold min-w-[80px] text-right",
                    tx.type === "credit" ? "text-success" : "text-danger"
                  )}>
                    {tx.type === "credit" ? "+" : "-"}
                    {formatCurrency(tx.amount)}
                  </div>
  
                  {/* Delete */}
                  <div className="relative group/del">
                    <button
                      onClick={() => role === "admin" && setShowDeleteId(tx.id)}
                      className={cn(
                        "p-1.5 rounded-lg transition-all opacity-0 group-hover:opacity-100",
                        role === "admin"
                          ? "hover:bg-danger/15 text-muted hover:text-danger"
                          : "cursor-not-allowed text-muted/40"
                      )}
                      aria-label="Delete transaction"
                    >
                      {role !== "admin" ? <Lock className="w-3.5 h-3.5" /> : <Trash2 className="w-3.5 h-3.5" />}
                    </button>
                    {role !== "admin" && (
                      <div className="absolute bottom-full right-0 mb-1.5 hidden group-hover/del:block z-10">
                        <div className="bg-surface-3 border border-border rounded-lg px-2.5 py-1.5 text-xs text-danger whitespace-nowrap shadow-card">
                          🔒 Viewer mode
                        </div>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-5 py-4 border-t border-border">
          <span className="text-xs text-muted">
            Page {currentPage} of {totalPages} · {filtered.length} total
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg hover:bg-surface-2 text-muted hover:text-text-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={cn(
                  "w-7 h-7 rounded-lg text-xs font-semibold transition-all",
                  page === currentPage
                    ? "bg-primary text-white shadow-glow-sm"
                    : "text-muted hover:bg-surface-2 hover:text-text-primary"
                )}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg hover:bg-surface-2 text-muted hover:text-text-primary transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}
