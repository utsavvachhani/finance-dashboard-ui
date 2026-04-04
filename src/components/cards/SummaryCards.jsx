import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { formatCurrency } from "../../utils/helpers";
import Skeleton from "../ui/Skeleton";

const CARDS = [
  {
    key: "totalBalance",
    label: "Total Balance",
    icon: Wallet,
    colors: { 
      iconBg: "bg-indigo-100 text-indigo-600 border-indigo-200 dark:bg-indigo-500/20 dark:text-indigo-400 dark:border-indigo-500/30", 
      cardBg: "bg-gradient-to-br from-indigo-50 to-purple-50 hover:from-indigo-100 hover:to-purple-100 border-indigo-200 shadow-sm dark:from-indigo-500/10 dark:to-purple-500/5 dark:border-indigo-500/20 dark:shadow-[0_0_20px_rgba(99,102,241,0.05)] dark:hover:from-indigo-500/15" 
    },
    isMain: true,
  },
  {
    key: "monthIncome",
    label: "Monthly Income",
    icon: TrendingUp,
    colors: { 
      iconBg: "bg-emerald-100 text-emerald-600 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-400 dark:border-emerald-500/20", 
      cardBg: "glass-card" 
    },
  },
  {
    key: "monthExpense",
    label: "Monthly Expenses",
    icon: TrendingDown,
    changeKey: "expenseChangePercent",
    colors: { 
      iconBg: "bg-rose-100 text-rose-600 border-rose-200 dark:bg-rose-500/15 dark:text-rose-400 dark:border-rose-500/20", 
      cardBg: "glass-card" 
    },
  },
];

export default function SummaryCards({ summary, loading }) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CARDS.map((c) => (
          <div key={c.key} className="glass-card flex flex-col gap-3">
            <Skeleton className="h-4 w-28 mb-2" />
            <Skeleton className="h-9 w-40 mb-1" />
            <Skeleton className="h-3 w-24" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {CARDS.map(({ key, label, icon: Icon, colors, changeKey, isMain }, i) => {
        const value  = summary?.[key] ?? 0;
        const change = changeKey ? summary?.[changeKey] : null;
        const isUp   = change >= 0;

        return (
          <motion.div
            key={key}
            className={`relative overflow-hidden border rounded-2xl p-6 flex flex-col gap-1 transition-all hover:scale-[1.02] ${colors.cardBg} ${!isMain ? "bg-white dark:bg-white/[0.03] dark:border-white/10" : ""}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.4, ease: "easeOut" }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</span>
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center border ${colors.iconBg}`}>
                <Icon size={18} />
              </div>
            </div>
            <div className="text-3xl font-bold font-outfit text-slate-900 dark:text-slate-50 tracking-tight">
              {formatCurrency(value)}
            </div>
            {change !== null && (
              <div className={`text-[0.75rem] font-medium mt-1 flex items-center gap-1 ${isUp ? "text-rose-600 dark:text-rose-400" : "text-emerald-600 dark:text-emerald-400"}`}>
                <span>{isUp ? "▲" : "▼"}</span>
                <span>{Math.abs(change)}% vs last month</span>
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
