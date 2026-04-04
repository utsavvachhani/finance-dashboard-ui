import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from "recharts";
import { formatCurrency } from "../../utils/helpers";
import Skeleton from "../ui/Skeleton";
import { useApp } from "../../context/AppContext";

const CustomTooltip = ({ active, payload, label, theme }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className={`border rounded-xl p-3.5 text-xs shadow-[0_4px_30px_rgba(0,0,0,0.1)] min-w-[140px] z-50 ${theme === "dark" ? "bg-[#14142a]/95 backdrop-blur-md border-white/10" : "bg-white/95 backdrop-blur-md border-slate-200"}`}>
      <p className={`mb-2 font-medium ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>{label}</p>
      <div className="flex flex-col gap-1.5">
        {payload.map((p) => {
          if (p.value === 0) return null;
          return (
            <div key={p.dataKey} className="flex justify-between items-center gap-4">
              <span style={{ color: p.color }} className="font-semibold">{p.name}</span>
              <span className={`font-outfit tracking-wide ${theme === "dark" ? "text-slate-200" : "text-slate-800"}`}>{formatCurrency(p.value)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default function SubcategoryComparison({ data, loading }) {
  const { state } = useApp();
  const theme = state.theme;

  if (loading) return <div className="glass-card min-h-[380px] flex flex-col mb-5"><Skeleton className="h-full w-full flex-1" /></div>;

  const tickColor = theme === "dark" ? "#64748b" : "#94a3b8";

  return (
    <div className="glass-card min-h-[380px] flex flex-col gap-6 mb-5">
      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-300">Income vs Expenses by Category</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">Comparing different financial sub-categories and their overall impact.</p>
      </div>
      <div className="flex-1 w-full -ml-2">
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === "dark" ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.05)"} />
            <XAxis 
              dataKey="category" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: tickColor, fontSize: 11, fontWeight: 500 }} 
              dy={10}
              angle={-20}
              textAnchor="end"
              height={50}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => formatCurrency(v, true)}
              tick={{ fill: tickColor, fontSize: 11, fontWeight: 500 }}
              dx={-10}
            />
            <Tooltip content={<CustomTooltip theme={theme} />} cursor={{ fill: theme === "dark" ? 'rgba(255,255,255,0.02)' : 'rgba(0,0,0,0.02)' }} />
            <Legend wrapperStyle={{ paddingTop: "10px", fontSize: "12px", color: tickColor }} iconType="circle" iconSize={8} />
            
            <Bar dataKey="Income" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={40} />
            <Bar dataKey="Expense" fill="#f43f5e" radius={[4, 4, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
