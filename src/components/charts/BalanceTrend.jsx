import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from "recharts";
import { formatCurrency } from "../../utils/helpers";
import Skeleton from "../ui/Skeleton";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__label">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.color }} className="chart-tooltip__row">
          {p.name}: {formatCurrency(p.value)}
        </p>
      ))}
    </div>
  );
};

export default function BalanceTrend({ data, loading }) {
  if (loading) return <div className="glass-card chart-card"><Skeleton className="h-full w-full" /></div>;

  return (
    <div className="glass-card chart-card">
      <h3 className="chart-title">Balance Trend — Last 6 Months</h3>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="10%" stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="90%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="10%" stopColor="#f43f5e" stopOpacity={0.3} />
              <stop offset="90%" stopColor="#f43f5e" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="month" tick={{ fill: "#94a3b8", fontSize: 12 }} />
          <YAxis
            tickFormatter={(v) => formatCurrency(v, true)}
            tick={{ fill: "#94a3b8", fontSize: 11 }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend wrapperStyle={{ color: "#94a3b8", fontSize: 12 }} />
          <Area
            type="monotone" dataKey="Income"
            stroke="#10b981" strokeWidth={2}
            fill="url(#incomeGrad)"
          />
          <Area
            type="monotone" dataKey="Expenses"
            stroke="#f43f5e" strokeWidth={2}
            fill="url(#expenseGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
