"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Bell, CheckCircle2, AlertTriangle, Info, Clock, 
  Trash2, Filter, MoreHorizontal, Settings, Megaphone,
  ArrowRight, ShieldAlert, Sparkles, LayoutDashboard
} from "lucide-react";
import { cn } from "@/lib/utils";

const alertsData = [
  { id: 1, type: "success", title: "Monthly Salary Credited", desc: "Your salary of $8,500.00 has been successfully deposited into your primary account.", time: "2 minutes ago", unread: true },
  { id: 2, type: "warning", title: "Budget Limit Reached", desc: "You have exceeded your monthly budget for 'Rent & Utilities' by $145.00.", time: "1 hour ago", unread: true },
  { id: 3, type: "info", title: "New Security Login", desc: "A new login was detected from a Chrome browser on a Windows device in New York, USA.", time: "5 hours ago", unread: false },
  { id: 4, type: "critical", title: "Large Transaction Detected", desc: "A withdrawal of $1,200.00 happened. Please confirm if this was you.", time: "12 hours ago", unread: true },
  { id: 5, type: "success", title: "Profit Projection Ready", desc: "Your Q1 AI-generated profit projection report for 2024 is now available for download.", time: "Yesterday", unread: false },
];

export function AlertsView() {
  const [alerts, setAlerts] = useState(alertsData);
  const unreadCount = alerts.filter(a => a.unread).length;

  const markAllRead = () => {
    setAlerts(alerts.map(a => ({ ...a, unread: false })));
  };

  const deleteAlert = (id: number) => {
    setAlerts(alerts.filter(a => a.id !== id));
  };

  return (
    <div className="space-y-6 pb-12 max-w-5xl mx-auto">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-1">
        <div className="flex items-center gap-4 text-center sm:text-left">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center relative">
             <Bell className="w-7 h-7 text-primary" />
             <div className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-white text-[10px] font-black flex items-center justify-center shadow-glow-sm">
               {unreadCount}
             </div>
          </div>
          <div>
            <h2 className="text-xl font-black text-text-primary uppercase tracking-tight">Security & Alerts</h2>
            <p className="text-xs text-muted mt-1 leading-relaxed max-w-sm">Manage your system warnings, financial alerts and important security messages.</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            onClick={markAllRead}
            className="px-4 py-2 rounded-xl bg-surface-2 border border-border text-xs font-bold text-text-secondary hover:text-text-primary hover:bg-surface-3 transition-all"
          >
            Mark all read
          </button>
          <button className="p-2.5 rounded-xl bg-surface-2 border border-border text-muted hover:text-text-primary transition-all">
             <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filter and system status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-3">
          <div className="flex items-center justify-between px-2 mb-2">
            <span className="text-[10px] font-black text-muted uppercase tracking-[0.14em] flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-primary" /> FILTER BY: <span className="text-primary hover:underline cursor-pointer">ALL ALERTS</span>
            </span>
          </div>

          <AnimatePresence initial={false}>
            {alerts.map((alert, i) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: i * 0.05 }}
                className={cn(
                  "glass-card rounded-2xl p-5 border border-border/40 group relative overflow-hidden transition-all",
                  alert.unread ? "bg-white/[0.03]" : "opacity-75"
                )}
              >
                {/* Unread indicator */}
                {alert.unread && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary shadow-glow-sm" />
                )}

                <div className="flex items-start gap-4 relative z-10">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm",
                    alert.type === 'success' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 
                    alert.type === 'warning' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 
                    alert.type === 'critical' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20 shadow-glow-danger' : 
                    'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                  )}>
                    {alert.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : 
                     alert.type === 'warning' ? <AlertTriangle className="w-5 h-5" /> : 
                     alert.type === 'critical' ? <ShieldAlert className="w-5 h-5" /> : 
                     <Info className="w-5 h-5" />}
                  </div>

                  <div className="flex-1 min-w-0 pr-12">
                    <div className="flex items-center gap-3 mb-1">
                       <h3 className="text-sm font-bold text-text-primary tracking-tight truncate">{alert.title}</h3>
                       {alert.unread && (
                         <span className="px-1.5 py-0.5 rounded bg-primary/20 text-primary text-[8px] font-black uppercase">UNREAD</span>
                       )}
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed mb-3">
                       {alert.desc}
                    </p>
                    <div className="flex items-center gap-1.5 text-[10px] text-muted font-bold">
                       <Clock className="w-3 h-3" />
                       <span>{alert.time}</span>
                    </div>
                  </div>

                  <div className="absolute right-4 top-5 flex items-center gap-2">
                    <button 
                      onClick={() => deleteAlert(alert.id)}
                      className="p-2 rounded-lg bg-surface-2 opacity-0 group-hover:opacity-100 transition-all hover:bg-danger/20 hover:text-danger text-muted border border-border"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <button className="p-2 rounded-lg bg-surface-2 transition-all hover:bg-surface-3 text-muted border border-border">
                      <MoreHorizontal className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {alerts.length === 0 && (
            <div className="p-12 text-center space-y-4">
               <div className="w-20 h-20 rounded-full bg-surface-2 border border-border flex items-center justify-center mx-auto text-muted">
                 <CheckCircle2 className="w-10 h-10 opacity-30" />
               </div>
               <p className="text-sm font-bold text-muted">No pending alerts</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
           <motion.div
             initial={{ opacity: 0, scale: 0.98 }}
             animate={{ opacity: 1, scale: 1 }}
             className="glass-card rounded-2xl p-6 lg:p-8 space-y-6 relative overflow-hidden"
           >
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-indigo-500/10 blur-[40px] pointer-events-none" />
              <div className="flex items-center gap-3">
                 <Megaphone className="w-5 h-5 text-primary" />
                 <h4 className="text-sm font-bold text-text-primary uppercase tracking-widest tracking-tight">System Status</h4>
              </div>

              <div className="space-y-4">
                 {[
                   { label: "Dashboard Portal", status: "Operational", color: "bg-emerald-500" },
                   { label: "AI Predictions Engine", status: "Operational", color: "bg-emerald-500" },
                   { label: "Transaction Syncing", status: "Degraded", color: "bg-amber-400" },
                   { label: "Automated Reports", status: "Operational", color: "bg-emerald-500" },
                 ].map((sys, i) => (
                   <div key={i} className="flex items-center justify-between p-3.5 bg-surface-2 rounded-xl border border-border transition-all hover:bg-surface-3">
                     <span className="text-xs font-medium text-text-secondary">{sys.label}</span>
                     <div className="flex items-center gap-2">
                        <span className={cn("w-2 h-2 rounded-full", sys.color, sys.status === 'Operational' ? 'shadow-glow-success' : 'animate-pulse shadow-glow-warning')} />
                        <span className="text-[10px] font-bold text-text-primary uppercase tracking-wider">{sys.status}</span>
                     </div>
                   </div>
                 ))}
              </div>

              <div className="pt-2">
                 <button className="w-full py-3 bg-primary/10 hover:bg-primary text-primary hover:text-white border border-primary/20 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all">
                    View Audit Logs
                 </button>
              </div>
           </motion.div>

           <motion.div
             initial={{ opacity: 0, scale: 0.98 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: 0.1 }}
             className="glass-card rounded-2xl p-6 lg:p-8 space-y-4 relative overflow-hidden border border-primary/20 bg-gradient-to-br from-primary/5 to-transparent"
           >
              <div className="flex items-center gap-3">
                 <Sparkles className="w-5 h-5 text-primary shadow-glow-sm" />
                 <h4 className="text-sm font-bold text-text-primary uppercase tracking-widest tracking-tight">AI Insights</h4>
              </div>
              <p className="text-xs text-text-secondary leading-relaxed">
                 You have <span className="font-extrabold text-primary">3</span> important financial anomalies detected this week. Click to explore.
              </p>
              <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-primary hover:text-white hover:bg-primary/20 px-3 py-2 rounded-lg transition-all w-fit">
                 Explore Now <ArrowRight className="w-3.5 h-3.5" />
              </button>
           </motion.div>
        </div>
      </div>
    </div>
  );
}
