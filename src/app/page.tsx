"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { StatCards } from "@/components/dashboard/StatCards";
import { BalanceTrendChart, SpendingDonutChart } from "@/components/dashboard/Charts";
import { TransactionTable } from "@/components/dashboard/TransactionTable";
import { InsightsCard } from "@/components/dashboard/InsightsCard";
import { AddTransactionModal, DeleteConfirmModal } from "@/components/dashboard/Modals";
import { StatCardSkeleton, ChartSkeleton, TableRowSkeleton } from "@/components/ui/Skeleton";
import { AnalyticsView } from "@/components/dashboard/AnalyticsView";
import { BudgetView } from "@/components/dashboard/BudgetView";
import { AlertsView } from "@/components/dashboard/AlertsView";
import { SettingsView } from "@/components/dashboard/SettingsView";
import { HelpDocsView } from "@/components/dashboard/HelpDocsView";
import { useDashboardStore } from "@/store/dashboardStore";
import {
  TrendingUp, PieChart, Bell, Settings, ArrowUpDown,
  LayoutDashboard, Lock, Sparkles, HelpCircle,
} from "lucide-react";

const PAGE_TITLES: Record<string, string> = {
  dashboard: "Dashboard",
  transactions: "Transactions",
  analytics: "Analytics",
  budget: "Budget Planner",
  alerts: "Alerts & Notifications",
  settings: "Settings & Profile",
  help: "Help & Documentation",
  logout: "Dashboard",
};

function ComingSoonPage({ label, icon: Icon }: { label: string; icon: React.ElementType }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center min-h-[60vh] gap-6"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <div className="absolute inset-0 rounded-full bg-primary/10 blur-2xl scale-150" />
        <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-surface-2 to-surface-3 border border-border flex items-center justify-center shadow-card">
          <Icon className="w-10 h-10 text-primary opacity-70" />
        </div>
      </motion.div>
      <div className="text-center">
        <h2 className="text-2xl font-bold text-text-primary mb-2">{label}</h2>
        <p className="text-text-secondary text-sm max-w-xs">
          This section is under active development. Coming soon with full production features.
        </p>
      </div>
      <div className="flex items-center gap-2 text-xs text-muted bg-surface-2 border border-border px-4 py-2 rounded-full">
        <Sparkles className="w-3.5 h-3.5 text-primary" />
        <span>Feature shipping in the next update</span>
      </div>
    </motion.div>
  );
}

function ViewerBanner() {
  const { role } = useDashboardStore();
  return (
    <AnimatePresence>
      {role === "viewer" && (
        <motion.div
          initial={{ opacity: 0, height: 0, marginBottom: 0 }}
          animate={{ opacity: 1, height: "auto", marginBottom: 16 }}
          exit={{ opacity: 0, height: 0, marginBottom: 0 }}
          className="overflow-hidden"
        >
          <div className="flex items-center gap-3 px-4 py-2.5 bg-amber-500/8 border border-amber-500/20 rounded-xl">
            <Lock className="w-4 h-4 text-amber-400 flex-shrink-0" />
            <p className="text-xs text-amber-300">
              <span className="font-bold">Viewer Mode — </span>
              Read-only access. Add, edit & delete actions are disabled. Switch to Admin to make changes.
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function DashboardPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeNav, setActiveNav] = useState("dashboard");

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(timer);
  }, []);

  const pageTitle = PAGE_TITLES[activeNav] ?? "Dashboard";

  const navIconMap: Record<string, React.ElementType> = {
    transactions: ArrowUpDown,
    analytics: TrendingUp,
    budget: PieChart,
    alerts: Bell,
    settings: Settings,
    help: LayoutDashboard,
  };

  const handleNavChange = (id: string) => {
    if (id === "logout") return;
    setActiveNav(id);
    setMobileOpen(false);
  };

  return (
    // KEY FIX: h-screen + overflow-hidden so the layout is fixed,
    // only the inner content area scrolls
    <div className="h-screen overflow-hidden bg-background flex relative">
      {/* Ambient background orbs */}
      <div className="orb-1" />
      <div className="orb-2" />

      {/* Sidebar — fixed height, never scrolls */}
      <Sidebar
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeNav={activeNav}
        onNavChange={handleNavChange}
      />

      {/* Right column: topbar + scrollable content */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10 h-screen overflow-hidden">

        {/* Topbar — sticky at top, never scrolls */}
        <Topbar onMenuClick={() => setMobileOpen(true)} pageTitle={pageTitle} onNavChange={handleNavChange} />

        {/* Scrollable content area — ONLY this scrolls */}
        <main className="flex-1 overflow-y-auto overflow-x-hidden">
          <div className="p-4 sm:p-5 lg:p-6 space-y-5 min-h-full">

            <ViewerBanner />

            <AnimatePresence mode="wait">
              {/* Dashboard page */}
              {activeNav === "dashboard" && (
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-5"
                >
                  {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                      {[0, 1, 2].map((i) => <StatCardSkeleton key={i} />)}
                    </div>
                  ) : (
                    <StatCards />
                  )}

                  {loading ? (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                      <div className="lg:col-span-2"><ChartSkeleton /></div>
                      <ChartSkeleton />
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                      <div className="lg:col-span-2">
                        <BalanceTrendChart />
                      </div>
                      <SpendingDonutChart />
                    </div>
                  )}

                  {loading ? (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 pt-2">
                    <ChartSkeleton />
                    <div className="lg:col-span-2 glass-card rounded-2xl overflow-hidden">
                      {[0, 1, 2, 3, 4].map((i) => <TableRowSkeleton key={i} />)}
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 pb-6 items-stretch pt-2">
                    <InsightsCard />
                    <TransactionTable className="lg:col-span-2" />
                  </div>
                )}
                </motion.div>
              )}

              {/* Transactions page */}
              {activeNav === "transactions" && (
                <motion.div
                  key="transactions"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <TransactionTable />
                </motion.div>
              )}

              {/* Analytics page */}
              {activeNav === "analytics" && (
                 <motion.div
                   key="analytics"
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -10 }}
                 >
                   <AnalyticsView />
                 </motion.div>
              )}

              {/* Budget page */}
              {activeNav === "budget" && (
                 <motion.div
                   key="budget"
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -10 }}
                 >
                   <BudgetView />
                 </motion.div>
              )}

              {/* Alerts page */}
              {activeNav === "alerts" && (
                 <motion.div
                   key="alerts"
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -10 }}
                 >
                   <AlertsView />
                 </motion.div>
              )}

              {/* Settings page */}
              {activeNav === "settings" && (
                 <motion.div
                   key="settings"
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -10 }}
                 >
                   <SettingsView />
                 </motion.div>
              )}

              {/* Help & Docs page */}
              {activeNav === "help" && (
                 <motion.div
                   key="help"
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -10 }}
                 >
                   <HelpDocsView />
                 </motion.div>
              )}

              {/* Other nav pages fallback */}
              {activeNav !== "dashboard" && 
               !["transactions", "analytics", "budget", "alerts", "settings", "help"].includes(activeNav) && 
               navIconMap[activeNav] && (
                <ComingSoonPage
                  key={activeNav}
                  label={pageTitle}
                  icon={navIconMap[activeNav]}
                />
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Modals */}
      <AddTransactionModal />
      <DeleteConfirmModal />
    </div>
  );
}
