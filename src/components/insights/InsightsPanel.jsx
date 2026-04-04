import { motion } from "framer-motion";
import Skeleton from "../ui/Skeleton";

const TREND_COLORS = {
  positive: "border-emerald-200 bg-emerald-50 dark:border-emerald-500/30 dark:bg-emerald-500/[0.02]",
  warning:  "border-amber-200 bg-amber-50 dark:border-amber-500/30 dark:bg-amber-500/[0.02]",
  up:       "border-rose-200 bg-rose-50 dark:border-rose-500/30 dark:bg-rose-500/[0.02]",
  down:     "border-emerald-200 bg-emerald-50 dark:border-emerald-500/30 dark:bg-emerald-500/[0.02]",
  neutral:  "border-indigo-200 bg-indigo-50 dark:border-indigo-500/30 dark:bg-indigo-500/[0.02]",
};

export default function InsightsPanel({ insights, loading, large }) {
  if (loading) {
    return (
      <div className={`grid gap-4 ${large ? "grid-cols-[repeat(auto-fill,minmax(240px,1fr))]" : "grid-cols-[repeat(auto-fill,minmax(200px,1fr))]"}`}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="glass-card flex flex-col gap-2 p-5">
            <Skeleton className="h-9 w-9 mb-3 rounded-xl" />
            <Skeleton className="h-3 w-28 mb-2" />
            <Skeleton className="h-7 w-20" />
            <Skeleton className="h-3 w-32 mt-1" />
          </div>
        ))}
      </div>
    );
  }

  if (!insights?.length) {
    return (
      <div className="glass-card text-center p-8 text-slate-500 flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center border border-slate-200 dark:border-white/10 text-xl">💡</div>
        <p>Not enough data to generate insights yet.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider pl-1">Data Insights</h3>
      <div className={`grid gap-4 ${large ? "grid-cols-[repeat(auto-fill,minmax(250px,1fr))]" : "grid-cols-[repeat(auto-fill,minmax(200px,1fr))]"}`}>
        {insights.map((insight, i) => (
          <motion.div
            key={insight.id}
            className={`glass-card flex flex-col gap-1.5 p-5 transition-transform hover:scale-[1.02] ${TREND_COLORS[insight.trend] || ""}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4, ease: "easeOut" }}
          >
            <div className="w-10 h-10 rounded-xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center text-xl mb-2 shadow-sm">
              {insight.icon}
            </div>
            <p className="text-[0.8rem] font-medium text-slate-500 dark:text-slate-400">{insight.title}</p>
            <p className="text-2xl font-bold font-outfit text-slate-900 dark:text-slate-50 tracking-tight">{insight.value}</p>
            <p className="text-[0.7rem] text-slate-500 dark:text-slate-500 mt-1 line-clamp-2">{insight.detail}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
