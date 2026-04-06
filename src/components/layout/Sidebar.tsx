"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard, ArrowUpDown, TrendingUp, Settings,
  X, PieChart, Bell, ChevronRight, LogOut,
  HelpCircle
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useDashboardStore } from "@/store/dashboardStore";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard", badge: null },
  { icon: ArrowUpDown, label: "Transactions", id: "transactions", badge: "25" },
  { icon: TrendingUp, label: "Analytics", id: "analytics", badge: null },
  { icon: PieChart, label: "Budget", id: "budget", badge: null },
  { icon: Bell, label: "Alerts", id: "alerts", badge: "3" },
  { icon: Settings, label: "Settings", id: "settings", badge: null },
];

const bottomItems = [
  { icon: HelpCircle, label: "Help & Docs", id: "help" },
  { icon: LogOut, label: "Sign Out", id: "logout" },
];

interface SidebarProps {
  mobileOpen?: boolean;
  onClose?: () => void;
  activeNav?: string;
  onNavChange?: (id: string) => void;
}

function SidebarContent({
  onClose,
  activeNav,
  onNavChange,
}: {
  onClose?: () => void;
  activeNav?: string;
  onNavChange?: (id: string) => void;
}) {
  const { user } = useDashboardStore();
  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* ─── Logo Area (RESTORED BRANDING) ─── */}
      <div className="flex items-center justify-between pl-9 pr-6 py-6 border-b border-white/5 bg-surface/50 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <motion.div 
             whileHover={{ scale: 1.05 }} 
             whileTap={{ scale: 0.95 }}
             className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center shadow-glow-sm overflow-hidden"
          >
            <img src="/favicon.svg" alt="Logo" className="w-5.5 h-5.5 object-contain" />
          </motion.div>
          <div className="flex flex-col">
            <span className="font-black text-lg text-text-primary uppercase tracking-tight leading-none"
              style={{
                background: "linear-gradient(135deg, #f0f0ff 0%, #a5b4fc 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Zorvyn
            </span>
            <span className="text-[8px] font-black text-primary uppercase tracking-[0.25em] mt-1.5 opacity-80 leading-none">Finance Pro</span>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="lg:hidden p-2 rounded-xl hover:bg-white/5 text-muted transition-all">
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* ─── Main Navigation ─── */}
      <div className="px-5 pt-5 pb-2">
        <span className="text-[10px] font-semibold text-muted tracking-[0.15em] uppercase">Main Menu</span>
      </div>
      <nav className="flex-1 px-3 space-y-0.5 overflow-y-auto scrollbar-hide">
        {navItems.map((item, i) => {
          const isActive = (activeNav ?? "dashboard") === item.id;
          return (
            <motion.button
              key={item.label}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, type: "spring" }}
              onClick={() => onNavChange?.(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all group relative",
                isActive ? "bg-primary/10 text-primary" : "text-text-secondary hover:text-text-primary hover:bg-surface-2"
              )}
            >
              <item.icon style={{ width: 17, height: 17 }} className={isActive ? "text-primary" : "text-muted group-hover:text-text-secondary"} />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center", isActive ? "bg-primary/20 text-primary" : "bg-surface-3 text-muted")}>
                  {item.badge}
                </span>
              )}
            </motion.button>
          );
        })}
      </nav>

      {/* ─── Restore Bottom Secondary Navigation (Help, Logout) ─── */}
      <div className="px-3 pt-2 pb-2 border-t border-border/50 mt-2 space-y-0.5">
        {bottomItems.map((item, i) => (
          <button
            key={item.label}
            onClick={() => onNavChange?.(item.id)}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-surface-2 transition-all group"
          >
            <item.icon
              style={{ width: 16, height: 16 }}
              className={cn("flex-shrink-0 text-muted group-hover:text-text-secondary transition-colors", item.id === "logout" && "group-hover:text-danger")}
            />
            <span className={cn("flex-1 text-left text-xs", item.id === "logout" && "group-hover:text-danger")}>{item.label}</span>
          </button>
        ))}
      </div>

      {/* ─── Profile Card area ─── */}
      <div className="px-3 pb-5 mt-2">
        <motion.div
           whileHover={{ y: -2 }}
           onClick={() => onNavChange?.("settings")}
           className="rounded-2xl p-3 flex items-center gap-3 cursor-pointer transition-all hover:bg-white/5 group border border-white/5 shadow-premium"
           style={{ background: "rgba(255,255,255,0.03)", backdropFilter: "blur(12px)" }}
        >
          <div className="relative flex-shrink-0 leading-none">
             <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-black text-xs overflow-hidden shadow-glow-sm">
                {user.avatar ? <img src={user.avatar} className="w-full h-full object-cover" alt="Avatar" /> : user.avatarInitials}
             </div>
             <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-success border-2 border-surface" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[12px] font-black text-text-primary truncate uppercase">{user.name || "User"}</div>
            <div className="text-[9px] text-muted truncate">{user.email || "guest@zorvyn.pro"}</div>
          </div>
          <ChevronRight className="w-3 h-3 text-muted group-hover:text-primary transition-all group-hover:translate-x-1" />
        </motion.div>
      </div>
    </div>
  );
}

export function Sidebar({ mobileOpen = false, onClose, activeNav, onNavChange }: SidebarProps) {
  return (
    <>
      <aside className="hidden lg:flex flex-col w-64 h-screen bg-surface border-r border-border sticky top-0 flex-shrink-0">
        <SidebarContent activeNav={activeNav} onNavChange={onNavChange} />
      </aside>
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="sidebar-overlay lg:hidden" onClick={onClose} />
            <motion.aside initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", damping: 25 }} className="fixed top-0 left-0 h-full w-72 bg-surface border-r border-border z-50 flex flex-col lg:hidden">
              <SidebarContent onClose={onClose} activeNav={activeNav} onNavChange={onNavChange} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
