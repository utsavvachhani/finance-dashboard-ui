"use client";
import { motion } from "framer-motion";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";
import { balanceTrend, spendingCategories } from "@/lib/mockData";
import { formatCurrency } from "@/lib/utils";
import { TrendingUp } from "lucide-react";

// ─── Custom Tooltip ────────────────────────────────────────────────────────────
function AreaTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <p className="text-xs text-muted mb-2 font-medium">{label}</p>
      {payload.map((entry: any) => (
        <div key={entry.dataKey} className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: entry.color }} />
          <span className="text-text-secondary capitalize">{entry.name}:</span>
          <span className="text-text-primary font-semibold">{formatCurrency(entry.value)}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Area Chart (Balance Trend) ─────────────────────────────────────────────
export function BalanceTrendChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.6 }}
      className="glass-card rounded-2xl p-5 sm:p-6"
    >
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-semibold text-text-primary">Balance Trend</h2>
          <p className="text-xs text-muted mt-0.5">Last 6 months overview</p>
        </div>
        <div className="flex items-center gap-1.5 text-success text-xs font-medium bg-success/10 border border-success/20 px-2.5 py-1 rounded-full">
          <TrendingUp className="w-3.5 h-3.5" />
          +56.0%
        </div>
      </div>

      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={balanceTrend} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity={0.4} />
              <stop offset="100%" stopColor="#6366f1" stopOpacity={0.02} />
            </linearGradient>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#10b981" stopOpacity={0.02} />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: "#71717a" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: "#71717a" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip content={<AreaTooltip />} />
          <Area
            type="monotone"
            dataKey="balance"
            stroke="#6366f1"
            strokeWidth={2.5}
            fill="url(#balanceGrad)"
            filter="url(#glow)"
            name="Balance"
          />
          <Area
            type="monotone"
            dataKey="income"
            stroke="#10b981"
            strokeWidth={2}
            fill="url(#incomeGrad)"
            name="Income"
          />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

// ─── Custom DonutChart Legend ─────────────────────────────────────────────────
function CustomLegend() {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4">
      {spendingCategories.map((cat) => (
        <div key={cat.name} className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: cat.color }} />
          <span className="text-xs text-text-secondary truncate">{cat.name}</span>
          <span className="text-xs font-semibold text-text-primary ml-auto flex-shrink-0">
            ${(cat.value / 1000 >= 1 ? (cat.value / 1000).toFixed(1) + "k" : cat.value.toFixed(0))}
          </span>
        </div>
      ))}
    </div>
  );
}

function DonutTooltip({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <p className="text-xs font-semibold text-text-primary">{payload[0].name}</p>
      <p className="text-xs text-muted mt-0.5">{formatCurrency(payload[0].value)}</p>
    </div>
  );
}

// ─── Donut Chart (Spending Categories) ───────────────────────────────────────
export function SpendingDonutChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.6 }}
      className="glass-card rounded-2xl p-5 sm:p-6"
    >
      <div className="mb-4">
        <h2 className="font-semibold text-text-primary">Spending Categories</h2>
        <p className="text-xs text-muted mt-0.5">Breakdown by category this month</p>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={spendingCategories}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            paddingAngle={3}
            dataKey="value"
            nameKey="name"
          >
            {spendingCategories.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.color}
                stroke="rgba(0,0,0,0.2)"
                strokeWidth={1}
              />
            ))}
          </Pie>
          <Tooltip content={<DonutTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      <CustomLegend />
    </motion.div>
  );
}
