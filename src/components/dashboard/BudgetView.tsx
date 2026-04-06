"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Target, Plus, Filter, Info, ArrowUpRight, 
  ArrowDownRight, CheckCircle2, AlertCircle, ShoppingBag, 
  Home, Coffee, Zap, Layers, Activity
} from "lucide-react";
import { formatCurrency, cn } from "@/lib/utils";

const budgets = [
  { id: 1, name: "Food & Dining", icon: Coffee, budget: 1200, spent: 409.5, color: "text-indigo-400", bg: "bg-indigo-400/10", border: "border-indigo-400/20" },
  { id: 2, name: "Rent & Utilities", icon: Home, budget: 2000, spent: 1995, color: "text-amber-400", bg: "bg-amber-400/10", border: "border-amber-400/20" },
  { id: 3, name: "Personal Shopping", icon: ShoppingBag, budget: 500, spent: 414.99, color: "text-rose-400", bg: "bg-rose-400/10", border: "border-rose-400/20" },
  { id: 4, name: "Future Investment", icon: Target, budget: 1500, spent: 500, color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/20" },
  { id: 5, name: "Transport/Travel", icon: Zap, budget: 300, spent: 82.5, color: "text-sky-400", bg: "bg-sky-400/10", border: "border-sky-400/20" },
  { id: 6, name: "Healthcare & Gym", icon: Activity, budget: 400, spent: 245.59, color: "text-violet-400", bg: "bg-violet-400/10", border: "border-violet-400/20" },
];

export function BudgetView() {
  return (
    <div className="space-y-6 pb-10">
      {/* Overview section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
           initial={{ opacity: 0, x: -20 }}
           animate={{ opacity: 1, x: 0 }}
           className="lg:col-span-2 glass-card rounded-2xl p-6 lg:p-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[60px] pointer-events-none" />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-8 relative z-10">
            <div>
              <h3 className="text-xl font-bold text-text-primary">Budget Monthly Goal</h3>
              <p className="text-xs text-muted mt-1 leading-relaxed max-w-sm">Manage your expenses and stay on track with smart budgeting rules.</p>
            </div>
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-xs font-bold shadow-glow-sm hover:shadow-glow hover:bg-primary-hover transition-all">
              <Plus className="w-4 h-4" /> Create New Item
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-text-secondary uppercase">Monthly Allocation</span>
                  <span className="text-xs font-bold text-text-primary">$5,900.00</span>
                </div>
                <div className="h-2.5 bg-surface-2 rounded-full overflow-hidden border border-border">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "62%" }}
                    className="h-full bg-gradient-to-r from-primary to-accent relative"
                  >
                    <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.1)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.1)_50%,rgba(255,255,255,0.1)_75%,transparent_75%,transparent)] bg-[length:10px_10px]" />
                  </motion.div>
                </div>
                <div className="flex items-center justify-between text-[10px] text-muted font-bold">
                   <span>$3,650 SPENT</span>
                   <span>62% USED</span>
                </div>
              </div>

              <div className="p-4 bg-surface-2/50 border border-border rounded-xl flex items-center gap-4">
                <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-text-primary">Under Yearly Target</p>
                  <p className="text-[10px] text-muted mt-0.5">Your spending is <span className="text-emerald-400 font-bold">$1,240</span> lower than your 2024 projections.</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-4">
               {[
                 { label: "Daily Allowance", value: "$45.22", icon: ArrowDownRight, color: "text-primary" },
                 { label: "Savings Target", value: "$1,500.00", icon: ArrowUpRight, color: "text-emerald-400" },
               ].map((item, i) => (
                 <div key={i} className="flex items-center justify-between p-4 bg-surface-2 rounded-xl border border-border group transition-all hover:bg-surface-3">
                   <div className="flex items-center gap-3">
                      <div className={cn("p-1.5 rounded-lg bg-surface-3 border border-border", item.color)}>
                        <item.icon className="w-4 h-4" />
                      </div>
                      <span className="text-xs font-bold text-text-secondary">{item.label}</span>
                   </div>
                   <span className="text-sm font-extrabold text-text-primary">{item.value}</span>
                 </div>
               ))}
            </div>
          </div>
        </motion.div>

        {/* Insights component right */}
        <motion.div
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           className="glass-card rounded-2xl p-6 lg:p-8 flex flex-col items-center text-center justify-center space-y-4"
        >
          <div className="w-16 h-16 rounded-full bg-primary/20 border border-primary/20 flex items-center justify-center text-primary relative">
             <div className="absolute inset-0 rounded-full bg-primary/10 animate-ping opacity-20" />
             <Target className="w-8 h-8 relative z-10" />
          </div>
          <div className="space-y-1">
             <h4 className="text-lg font-bold text-text-primary uppercase tracking-tight">Active Strategy</h4>
             <p className="text-xs text-muted">Aggressive Savings Goal (50/30/20 Rule)</p>
          </div>
          <div className="w-full h-px bg-border my-2" />
          <p className="text-xs text-text-secondary leading-relaxed">
            You are missing your <span className="font-bold text-primary">Healthcare</span> goal by 15%. Consider re-allocating <span className="font-bold text-amber-400">$120</span> from Entertainment.
          </p>
          <button className="w-full py-2.5 rounded-xl bg-surface-2 hover:bg-surface-3 border border-border text-[10px] font-bold uppercase tracking-[0.15em] text-muted hover:text-text-primary transition-all">
             Recalculate AI Strategy
          </button>
        </motion.div>
      </div>

      {/* Categories grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
           <h3 className="text-sm font-bold text-text-primary uppercase tracking-widest flex items-center gap-2">
             <Filter className="w-4 h-4 text-primary" /> Active Budgets
           </h3>
           <div className="text-[10px] font-bold text-muted uppercase tracking-wider flex items-center gap-2">
             SORT BY: <span className="text-primary cursor-pointer hover:underline">PRIORITY</span>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {budgets.map((item, i) => {
            const ratio = (item.spent / item.budget) * 100;
            const isDanger = ratio > 90;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4, borderColor: "rgba(99,102,241,0.2)" }}
                className="glass-card rounded-2xl p-6 border border-border/50 group transition-all"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className={cn("p-3 rounded-xl transition-all shadow-sm group-hover:shadow-glow-sm", item.bg, item.border)}>
                    <item.icon className={cn("w-6 h-6", item.color)} />
                  </div>
                  <div className="flex flex-col items-end">
                     <span className="text-[10px] font-bold text-muted uppercase tracking-widest leading-none mb-1">REMAINING</span>
                     <span className={cn("text-lg font-black tracking-tight", isDanger ? "text-danger" : "text-emerald-400")}>
                       {formatCurrency(item.budget - item.spent)}
                     </span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-text-primary">{item.name}</span>
                      <span className="font-bold text-muted">{formatCurrency(item.spent)} / {formatCurrency(item.budget)}</span>
                    </div>
                    <div className="h-2 bg-surface-2 rounded-full overflow-hidden border border-border/30">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${ratio}%` }}
                        className={cn("h-full rounded-full transition-all duration-1000", isDanger ? "bg-danger shadow-glow-danger" : ratio > 60 ? "bg-amber-400" : "bg-emerald-400 shadow-glow-success")} 
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="px-2 py-0.5 rounded-lg bg-surface-2 text-[9px] font-bold uppercase tracking-wider text-muted border border-border">
                      {isDanger ? "⚠️ OVER BUDGET" : "✅ HEALTHY"}
                    </div>
                    <button className="text-[10px] font-bold text-primary hover:text-white uppercase tracking-widest flex items-center gap-1.5 px-2 py-0.5 rounded hover:bg-primary/20 transition-all">
                      Details <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
