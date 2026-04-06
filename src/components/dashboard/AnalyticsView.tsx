"use client";
import { motion } from "framer-motion";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, AreaChart, Area, Cell, PieChart, Pie
} from "recharts";
import { 
  TrendingUp, TrendingDown, Target, Activity, Calendar, 
  ArrowRight, Download, Filter, Layers, Zap
} from "lucide-react";
import { formatCurrency, cn } from "@/lib/utils";
import { balanceTrend, spendingCategories } from "@/lib/mockData";

const monthlyData = [
  { month: "Jan", income: 11000, expense: 3200, savings: 7800 },
  { month: "Feb", income: 8400, expense: 4100, savings: 4300 },
  { month: "Mar", income: 12500, expense: 3900, savings: 8600 },
  { month: "Apr", income: 9800, expense: 5200, savings: 4600 },
  { month: "May", income: 13200, expense: 4300, savings: 8900 },
  { month: "Jun", income: 11800, expense: 3800, savings: 8000 },
];

export function AnalyticsView() {
  return (
    <div className="space-y-6 pb-10">
      {/* Header with quick stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Financial Health", value: "94/100", icon: Activity, color: "text-emerald-400", bg: "bg-emerald-500/10" },
          { label: "Net Profit Margin", value: "68%", icon: TrendingUp, color: "text-primary", bg: "bg-primary/10" },
          { label: "Yearly Growth", value: "+22.4%", icon: Zap, color: "text-amber-400", bg: "bg-amber-500/10" },
          { label: "Tax Liability", value: "$4,200", icon: Layers, color: "text-indigo-400", bg: "bg-indigo-500/10" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="glass-card rounded-2xl p-5 border border-border/50"
          >
            <div className="flex items-center justify-between mb-2">
              <div className={cn("p-2 rounded-lg", stat.bg)}>
                <stat.icon className={cn("w-4 h-4", stat.color)} />
              </div>
              <span className="text-[10px] uppercase font-bold text-muted tracking-wider">LATEST</span>
            </div>
            <div className="text-xl font-bold text-text-primary">{stat.value}</div>
            <p className="text-xs text-muted mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Income vs Expense Bar Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-2 glass-card rounded-2xl p-6 lg:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="font-bold text-text-primary text-lg">Income vs Expenses</h3>
              <p className="text-xs text-muted mt-1 leading-relaxed">Comparison of monthly cash flow</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 rounded-lg bg-surface-2 border border-border text-muted hover:text-text-primary hover:bg-surface-3 transition-all">
                <Download className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/20 text-primary text-xs font-bold transition-all cursor-pointer">
                <Calendar className="w-4 h-4" />
                <span>Last 6 Months</span>
              </div>
            </div>
          </div>

          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis 
                dataKey="month" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#71717a', fontSize: 11 }}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#71717a', fontSize: 10 }}
                tickFormatter={(v) => `$${v/1000}k`}
              />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.03)' }}
                contentStyle={{ 
                   backgroundColor: '#111113', 
                   border: '1px solid rgba(255,255,255,0.1)',
                   borderRadius: '12px',
                   boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                   fontSize: '12px',
                   color: '#fafafa'
                }}
              />
              <Bar 
                dataKey="income" 
                name="Income"
                fill="#6366f1" 
                radius={[4, 4, 0, 0]} 
                barSize={32}
              />
              <Bar 
                dataKey="expense" 
                name="Expenses"
                fill="rgba(239, 68, 68, 0.4)" 
                radius={[4, 4, 0, 0]} 
                barSize={32}
              />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Small Pie Chart Breakdown */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.1 }}
           className="glass-card rounded-2xl p-6 lg:p-8 flex flex-col"
        >
          <div className="mb-8">
            <h3 className="font-bold text-text-primary text-lg">Category Allocation</h3>
            <p className="text-xs text-muted mt-1 leading-relaxed">Percentage of total spend</p>
          </div>
          
          <div className="flex-1 flex items-center justify-center relative py-6">
             <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                <span className="text-2xl font-bold text-text-primary">100%</span>
                <span className="text-[10px] text-muted font-bold uppercase tracking-widest">Total</span>
             </div>
             <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={spendingCategories}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                    stroke="none"
                  >
                    {spendingCategories.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
             </ResponsiveContainer>
          </div>

          <div className="space-y-2 mt-6">
            {spendingCategories.slice(0, 4).map((entry, i) => (
              <div key={i} className="flex items-center justify-between text-xs transition-all hover:bg-white/5 p-1 rounded-lg px-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                  <span className="text-text-secondary">{entry.name}</span>
                </div>
                <span className="font-bold text-text-primary">
                  {Math.round((entry.value / spendingCategories.reduce((a, b) => a + b.value, 0)) * 100)}%
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Prediction / Analysis card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="glass-card rounded-2xl p-8 relative overflow-hidden bg-gradient-to-br from-primary/5 to-transparent border border-primary/20"
      >
        <div className="absolute top-0 right-0 w-60 h-60 bg-primary/10 blur-[100px] pointer-events-none" />
        <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
          <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center shadow-glow text-white flex-shrink-0">
            <Zap className="w-8 h-8" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <span className="px-2 py-0.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-[10px] font-extrabold uppercase tracking-widest">SMART PREDICTION</span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            </div>
            <h3 className="text-xl font-extrabold text-text-primary tracking-tight">AI Sales & Spend Projections</h3>
            <p className="text-sm text-text-secondary mt-2 leading-relaxed max-w-2xl">
              Based on your pattern from the last 6 months, we predict your revenue will grow by <span className="text-emerald-400 font-bold">12.5%</span> 
              while expenses stay stable. This could result in an additional <span className="font-bold text-primary">$3,400</span> in net profit next quarter.
            </p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white text-sm font-bold shadow-glow-sm hover:shadow-glow hover:bg-primary-hover transition-all">
            Unlock Full Report <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
