import { formatCurrency } from "../../utils/helpers";
import { motion } from "framer-motion";

export default function SpendingBreakdown({ data }) {
  if (!data?.length) return null;

  const total = data.reduce((acc, d) => acc + d.value, 0);

  return (
    <div className="glass-card flex flex-col gap-5">
      <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Detailed Category Breakdown</h3>
      <div className="flex flex-col gap-4">
        {data
          .sort((a, b) => b.value - a.value)
          .map((item, i) => {
            const pct = ((item.value / total) * 100).toFixed(1);
            return (
              <motion.div 
                key={item.name} 
                className="flex flex-col gap-2 group"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0 shadow-sm"
                      style={{ background: item.color, boxShadow: `0 0 8px ${item.color}80` }}
                    />
                    <span className="font-medium text-slate-700 dark:text-slate-200">{item.name}</span>
                    <span className="text-[0.7rem] font-medium text-slate-500 bg-slate-100 border border-slate-200 dark:border-0 dark:bg-white/5 px-2 py-0.5 rounded-md">{pct}%</span>
                  </div>
                  <span className="font-semibold text-slate-800 dark:text-slate-100 font-outfit">{formatCurrency(item.value)}</span>
                </div>
                <div className="h-1.5 w-full bg-slate-100 dark:bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000 ease-out group-hover:opacity-80"
                    style={{ width: `${pct}%`, background: item.color }}
                  />
                </div>
              </motion.div>
            );
          })}
      </div>
    </div>
  );
}
