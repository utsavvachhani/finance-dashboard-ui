import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer
} from "recharts";
import { formatCurrency } from "../../utils/helpers";
import Skeleton from "../ui/Skeleton";
import { useApp } from "../../context/AppContext";

const CustomTooltip = ({ active, payload, theme }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0];
  return (
    <div className={`border rounded-xl p-3 px-4 text-xs shadow-xl flex items-center gap-3 ${theme === "dark" ? "bg-[#14142a]/95 backdrop-blur-md border-white/10" : "bg-white/95 backdrop-blur-md border-slate-200"}`}>
      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: d.payload.color }} />
      <div className="flex flex-col">
        <p className={`font-medium ${theme === "dark" ? "text-slate-400" : "text-slate-500"}`}>{d.name}</p>
        <p className={`font-semibold font-outfit text-sm tracking-wide ${theme === "dark" ? "text-slate-100" : "text-slate-900"}`}>{formatCurrency(d.value)}</p>
      </div>
    </div>
  );
};

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.05) return null;
  const RADIAN = Math.PI / 180;
  const r = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={11} fontWeight={600} style={{ textShadow: '0px 1px 3px rgba(0,0,0,0.8)' }}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export default function CategoryPie({ data, loading }) {
  const { state } = useApp();
  const theme = state.theme;

  if (loading) return <div className="glass-card min-h-[340px] flex flex-col"><Skeleton className="h-full w-full flex-1" /></div>;
  if (!data?.length) {
    return (
      <div className="glass-card min-h-[340px] flex flex-col items-center justify-center text-slate-500 dark:text-slate-500 gap-3">
        <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center border border-slate-200 dark:border-white/10">📊</div>
        <p className="text-sm">No expense data this month</p>
      </div>
    );
  }

  const textColor = theme === "dark" ? "#94a3b8" : "#64748b";

  return (
    <div className="glass-card min-h-[340px] flex flex-col gap-2">
      <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-300">Spending Breakdown — This Month</h3>
      <div className="flex-1 w-full h-full min-h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={75}
              outerRadius={110}
              paddingAngle={4}
              dataKey="value"
              stroke="none"
              labelLine={false}
              label={renderCustomLabel}
            >
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip theme={theme} />} cursor={false} />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: "12px", color: textColor, bottom: 0 }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
