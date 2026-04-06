"use client";
import React, { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu, Bell, Shield, Eye,
  Settings, Search, Plus, Lock, CheckCircle2,
  AlertCircle
} from "lucide-react";
import { useDashboardStore } from "@/store/dashboardStore";
import { cn } from "@/lib/utils";

interface TopbarProps {
  onMenuClick: () => void;
  pageTitle?: string;
  onNavChange?: (id: string) => void;
}

export function Topbar({ onMenuClick, pageTitle = "Dashboard", onNavChange }: TopbarProps) {
  const { role, setRole, searchQuery, setSearchQuery, setShowAddModal } = useDashboardStore();
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const [showNotifs, setShowNotifs] = useState(false);
  
  const roleRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Salary Credited", desc: "$8,500 successfully added", time: "2m ago", unread: true, type: "success" },
    { id: 2, title: "Budget Alert", desc: "Rent category at 90% limit", time: "1h ago", unread: true, type: "warning" },
  ]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const markAsRead = (id: number) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, unread: false } : n));
  };

  const formattedDate = useMemo(() => {
    return new Date().toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    }).toUpperCase();
  }, []);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (roleRef.current && !roleRef.current.contains(e.target as Node)) setShowRoleMenu(false);
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotifs(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <header className="flex-shrink-0 flex items-center justify-between px-3 sm:px-6 py-2 bg-surface/95 backdrop-blur-xl border-b border-border z-30 sticky top-0 h-[64px] sm:h-[72px]">
      {/* Left Section */}
      <div className="flex items-center gap-2 sm:gap-4 h-full">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-xl hover:bg-white/5 text-muted hover:text-text-primary transition-all flex items-center justify-center flex-shrink-0"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex lg:hidden items-center gap-3 h-full ml-1.5 transition-all">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-indigo-600 flex items-center justify-center shadow-glow-sm flex-shrink-0 overflow-hidden">
            <img src="/favicon.svg" alt="Logo" className="w-4.5 h-4.5 object-contain" />
          </div>
          <div className="flex flex-col justify-center min-w-0">
            <span className="text-[12px] font-black text-text-primary uppercase truncate leading-none">Zorvyn</span>
            <span className="text-[7px] font-black text-primary uppercase tracking-[0.2em] mt-1 opacity-80 leading-none">Finance Pro</span>
          </div>
        </div>

        <div className="hidden lg:flex flex-col justify-center">
            <h1 className="text-xl font-black text-text-primary uppercase tracking-tight leading-none">{pageTitle}</h1>
            <p className="text-[10px] font-black text-text-secondary uppercase tracking-[0.15em] mt-2.5 opacity-100 leading-none">{formattedDate}</p>
        </div>
      </div>

      {/* Restore Center Search BOX */}
      <div className="hidden lg:flex flex-1 justify-center px-10">
        <div className="relative w-full max-w-md group">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search Intelligence..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-2.5 bg-surface-2 border border-border rounded-xl text-[11px] font-medium text-text-primary placeholder:text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all shadow-inner" 
          />
        </div>
      </div>

      {/* Right Utilities */}
      <div className="flex items-center gap-1.5 sm:gap-3 h-full">
        
        {/* Restore Shield (Role Swapper) Dropdown Functional Logic */}
        <div className="relative flex items-center" ref={roleRef}>
          <button onClick={() => setShowRoleMenu(!showRoleMenu)} className="flex items-center gap-1.5 h-9 sm:h-10 px-2 sm:px-4 rounded-xl border border-border text-[10px] font-black bg-surface-2 hover:border-primary/30 transition-all uppercase tracking-widest text-muted">
            <Shield className={cn("w-3.5 h-3.5", role === "admin" ? "text-primary" : "text-amber-500")} />
            <span className="hidden xs:inline">{role}</span>
          </button>
          
          <AnimatePresence>
            {showRoleMenu && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute top-full right-0 mt-3 w-56 glass-card rounded-2xl shadow-glow z-50 p-2 space-y-1"
                style={{ background: "#111113", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                  <button
                    onClick={() => { setRole("admin"); setShowRoleMenu(false); }}
                    className={cn("w-full flex items-center gap-3 p-2.5 rounded-xl transition-all", role === "admin" ? "bg-primary/10 text-primary" : "hover:bg-white/5 text-muted")}
                  >
                    <Shield className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase">Admin Manager</span>
                  </button>
                  <button
                    onClick={() => { setRole("viewer"); setShowRoleMenu(false); }}
                    className={cn("w-full flex items-center gap-3 p-2.5 rounded-xl transition-all", role === "viewer" ? "bg-amber-500/10 text-amber-500" : "hover:bg-white/5 text-muted")}
                  >
                    <Eye className="w-4 h-4" />
                    <span className="text-[10px] font-black uppercase">Viewer Access</span>
                  </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative flex items-center" ref={notifRef}>
           <button onClick={() => setShowNotifs(!showNotifs)} className={cn("p-2.5 rounded-xl transition-all relative", showNotifs ? "bg-white/10 text-primary shadow-glow-sm" : "text-muted hover:text-text-primary")}>
             <Bell className="w-5 h-5" />
             {unreadCount > 0 && <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-primary rounded-full shadow-glow-sm animate-pulse" />}
           </button>

           <AnimatePresence>
            {showNotifs && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className="absolute top-full right-0 mt-3 w-72 glass-card rounded-2xl shadow-glow overflow-hidden z-50 p-2"
                style={{ background: "#111113", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <div className="px-3 py-2 border-b border-white/5 mb-1 flex items-center justify-between">
                   <span className="text-[10px] font-black text-muted uppercase tracking-widest">Alerts</span>
                   {unreadCount > 0 && <span className="text-[9px] font-black text-primary px-2 bg-primary/10 rounded-full">{unreadCount} NEW</span>}
                </div>
                {notifications.map((n) => (
                  <button key={n.id} onClick={() => markAsRead(n.id)} className={cn("w-full text-left p-3 rounded-xl transition-all group flex items-start gap-3", n.unread ? "bg-white/[0.03]" : "opacity-40 grayscale hover:opacity-100 hover:grayscale-0 hover:bg-white/[0.02]")}>
                    <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5", n.type === 'success' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400')}>
                      {n.type === 'success' ? <CheckCircle2 size={14} /> : <AlertCircle size={14} />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[11px] font-bold text-text-primary group-hover:text-primary transition-colors truncate">{n.title}</div>
                      <div className="text-[10px] text-muted line-clamp-1 mt-0.5 whitespace-normal">{n.desc}</div>
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center">
           <button onClick={() => onNavChange?.("settings")} className="p-2.5 rounded-xl text-muted hover:text-text-primary transition-all">
             <Settings className="w-5 h-5" />
           </button>
        </div>

        <div className="flex items-center">
          <motion.button
            whileHover={role === "admin" ? { y: -1 } : {}}
            whileTap={role === "admin" ? { scale: 0.95 } : {}}
            onClick={() => role === "admin" && setShowAddModal(true)}
            className={cn(
              "flex items-center justify-center gap-1.5 rounded-xl h-9 px-3 sm:h-11 sm:px-6 transition-all duration-300 shadow-glow-sm font-black uppercase tracking-widest",
              role === "admin" ? "bg-primary text-white" : "bg-surface-3 text-muted cursor-not-allowed opacity-40 border grayscale"
            )}
          >
            {role === "admin" ? <Plus className="w-4 h-4 sm:w-5" /> : <Lock className="w-3.5 h-3.5" />}
            <span className="text-[11px]">ADD</span>
          </motion.button>
        </div>
      </div>
    </header>
  );
}
