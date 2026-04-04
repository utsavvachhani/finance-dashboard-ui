import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from "recharts";
import { formatCurrency } from "../../utils/helpers";
import Skeleton from "../ui/Skeleton";
import { useApp } from "../../context/AppContext";

const CustomTooltip = ({ active, payload, label, theme }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className={`border rounded-xl p-3.5 text-xs shadow-[0_4px_30px_rgba(0,0,0,0.1)] min-w-[140px] ${theme === "dark" ? "bg-[#14142a]/95 backdrop-blur-md border-white/10" : "bg-white/95 backdrop-blur-md border-slate-200"}`}>
      <p className={`mb-2 font-medium ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>{label}</p>
      <div className="flex flex-col gap-1.5">
        {payload.map((p) => (
          <div key={p.dataKey} className="flex justify-between items-center gap-4">
            <span style={{ color: p.color }} className="font-semibold">{p.name}</span>
            <span className={`font-outfit tracking-wide ${theme === "dark" ? "text-slate-200" : "text-slate-800"}`}>{formatCurrency(p.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function BalanceTrend({ data, loading }) {
  const { state } = useApp();
  const theme = state.theme;

  if (loading) return <div className="glass-card min-h-[340px] flex flex-col"><Skeleton className="h-full w-full flex-1" /></div>;

  const tickColor = theme === "dark" ? "#64748b" : "#94a3b8";

  return (
    <div className="glass-card min-h-[340px] flex flex-col gap-6">
      <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-300">Balance Trend — Last 12 Months</h3>
      <div className="flex-1 w-full h-full min-h-[260px] -ml-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={theme === "dark" ? 0.3 : 0.4} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={theme === "dark" ? 0.3 : 0.4} />
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={theme === "dark" ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.05)"} />
            <XAxis 
              dataKey="month" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: tickColor, fontSize: 11, fontWeight: 500 }} 
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => formatCurrency(v, true)}
              tick={{ fill: tickColor, fontSize: 11, fontWeight: 500 }}
              dx={-10}
            />
            <Tooltip content={<CustomTooltip theme={theme} />} cursor={{ stroke: theme === "dark" ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)', strokeWidth: 1, strokeDasharray: '4 4' }} />
            <Legend wrapperStyle={{ paddingTop: "20px", fontSize: "12px", color: tickColor }} iconType="circle" iconSize={8} />
            <Area
              type="monotone" dataKey="Income"
              stroke="#10b981" strokeWidth={2.5}
              fill="url(#incomeGrad)"
              activeDot={{ r: 6, strokeWidth: 0, fill: "#10b981" }}
            />
            <Area
              type="monotone" dataKey="Expenses"
              stroke="#f43f5e" strokeWidth={2.5}
              fill="url(#expenseGrad)"
              activeDot={{ r: 6, strokeWidth: 0, fill: "#f43f5e" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
