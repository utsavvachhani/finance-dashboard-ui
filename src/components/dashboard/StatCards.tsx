"use client";
import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight, DollarSign } from "lucide-react";
import { LineChart, Line, ResponsiveContainer } from "recharts";
import { formatCurrency } from "@/lib/utils";
import { balanceSparkline, incomeSparkline, expenseSparkline } from "@/lib/mockData";
import { cn } from "@/lib/utils";

const sparklineData = (values: number[]) => values.map((v, i) => ({ i, v }));

function Sparkline({ data, color }: { data: number[]; color: string }) {
  return (
    <ResponsiveContainer width="100%" height={48}>
      <LineChart data={sparklineData(data)} margin={{ top: 4, right: 4, left: 4, bottom: 4 }}>
        <Line
          type="monotone"
          dataKey="v"
          stroke={color}
          strokeWidth={2}
          dot={false}
          strokeLinecap="round"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

// 3D tilt card for Total Balance
function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const springX = useSpring(rotateX, { stiffness: 150, damping: 20 });
  const springY = useSpring(rotateY, { stiffness: 150, damping: 20 });
  const glareX = useTransform(springY, [-15, 15], ["0%", "100%"]);
  const glareY = useTransform(springX, [15, -15], ["0%", "100%"]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-y * 15);
    rotateY.set(x * 15);
  }, [rotateX, rotateY]);

  const handleMouseLeave = useCallback(() => {
    rotateX.set(0);
    rotateY.set(0);
  }, [rotateX, rotateY]);

  return (
    <motion.div
      ref={cardRef}
      style={{
        rotateX: springX,
        rotateY: springY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn("relative cursor-default", className)}
    >
      {children}
      {/* Glare effect */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 hover:opacity-100 transition-opacity"
        style={{
          background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.07) 0%, transparent 60%)`,
        }}
      />
    </motion.div>
  );
}

const statsConfig = [
  {
    id: "balance",
    label: "Total Balance",
    value: 28400,
    change: "+12.4%",
    positive: true,
    icon: Wallet,
    color: "#6366f1",
    glowColor: "rgba(99,102,241,0.2)",
    sparkline: balanceSparkline,
    tilt: true,
  },
  {
    id: "income",
    label: "Monthly Income",
    value: 13500,
    change: "+8.2%",
    positive: true,
    icon: TrendingUp,
    color: "#10b981",
    glowColor: "rgba(16,185,129,0.15)",
    sparkline: incomeSparkline,
    tilt: false,
  },
  {
    id: "expenses",
    label: "Total Expenses",
    value: 3650,
    change: "-3.1%",
    positive: false,
    icon: TrendingDown,
    color: "#ef4444",
    glowColor: "rgba(239,68,68,0.15)",
    sparkline: expenseSparkline,
    tilt: false,
  },
];

function StatCard({ stat, index }: { stat: typeof statsConfig[0]; index: number }) {
  const inner = (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 + 0.2, duration: 0.5, ease: "easeOut" }}
      className="glass-card rounded-2xl p-5 sm:p-6 h-full"
      style={{ boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 40px ${stat.glowColor}` }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-text-secondary">{stat.label}</span>
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ background: `${stat.color}20`, border: `1px solid ${stat.color}30` }}
        >
          <stat.icon className="w-4.5 h-4.5" style={{ width: 18, height: 18, color: stat.color }} />
        </div>
      </div>

      {/* Value */}
      <div className="mb-3">
        <span className="text-2xl sm:text-3xl font-bold text-text-primary tracking-tight">
          {formatCurrency(stat.value)}
        </span>
      </div>

      {/* Sparkline */}
      <div className="mb-3">
        <Sparkline data={stat.sparkline} color={stat.color} />
      </div>

      {/* Change badge */}
      <div className="flex items-center gap-1.5">
        {stat.positive
          ? <ArrowUpRight className="w-3.5 h-3.5 text-success" />
          : <ArrowDownRight className="w-3.5 h-3.5 text-danger" />
        }
        <span className={cn("text-xs font-semibold", stat.positive ? "text-success" : "text-danger")}>
          {stat.change}
        </span>
        <span className="text-xs text-muted">vs last month</span>
      </div>

      {stat.id === "balance" && (
        <div className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            background: "linear-gradient(135deg, rgba(99,102,241,0.06) 0%, transparent 100%)",
          }}
        />
      )}
    </motion.div>
  );

  if (stat.tilt) {
    return (
      <TiltCard className="h-full hidden lg:block">
        {inner}
      </TiltCard>
    );
  }
  return (
    <div className="mt-0 h-full">
       <div className={cn(stat.tilt ? "lg:hidden h-full" : "h-full")}>
         {inner}
       </div>
    </div>
  );
}

export function StatCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
      {statsConfig.map((stat, i) => (
        <div key={stat.id} className={cn(
          "relative h-full",
          i === 0 ? "md:col-span-2 lg:col-span-1" : ""
        )}>
          <StatCard stat={stat} index={i} />
        </div>
      ))}
    </div>
  );
}
