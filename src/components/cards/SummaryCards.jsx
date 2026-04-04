import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { formatCurrency } from "../../utils/helpers";
import Skeleton from "../ui/Skeleton";

const CARDS = [
  {
    key: "totalBalance",
    label: "Total Balance",
    icon: Wallet,
    color: "card--blue",
    isMain: true,
  },
  {
    key: "monthIncome",
    label: "Monthly Income",
    icon: TrendingUp,
    color: "card--green",
  },
  {
    key: "monthExpense",
    label: "Monthly Expenses",
    icon: TrendingDown,
    color: "card--rose",
    changeKey: "expenseChangePercent",
  },
];

export default function SummaryCards({ summary, loading }) {
  if (loading) {
    return (
      <div className="summary-cards">
        {CARDS.map((c) => (
          <div key={c.key} className="glass-card summary-card">
            <Skeleton className="h-4 w-24 mb-3" />
            <Skeleton className="h-8 w-36 mb-2" />
            <Skeleton className="h-3 w-20" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="summary-cards">
      {CARDS.map(({ key, label, icon: Icon, color, changeKey, isMain }, i) => {
        const value  = summary?.[key] ?? 0;
        const change = changeKey ? summary?.[changeKey] : null;
        const isUp   = change >= 0;

        return (
          <motion.div
            key={key}
            className={`glass-card summary-card ${color} ${isMain ? "summary-card--main" : ""}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="summary-card__header">
              <span className="summary-card__label">{label}</span>
              <div className="summary-card__icon-wrap">
                <Icon size={18} />
              </div>
            </div>
            <div className="summary-card__value">
              {formatCurrency(value)}
            </div>
            {change !== null && (
              <div className={`summary-card__change ${isUp ? "change--up" : "change--down"}`}>
                {isUp ? "▲" : "▼"} {Math.abs(change)}% vs last month
              </div>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
