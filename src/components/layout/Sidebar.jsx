import { NavLink } from "react-router-dom";
import { LayoutDashboard, ArrowLeftRight, Lightbulb, TrendingUp, Users } from "lucide-react";
import RoleSwitcher from "../ui/RoleSwitcher";
import { useApp } from "../../context/AppContext";

const NAV_ITEMS = [
  { to: "/",             icon: LayoutDashboard, label: "Dashboard" },
  { to: "/transactions", icon: ArrowLeftRight,  label: "Transactions" },
  { to: "/insights",     icon: Lightbulb,       label: "Insights" },
  { to: "/compare",      icon: Users,           label: "Compare", adminOnly: true },
];

export default function Sidebar({ collapsed, onToggle }) {
  const { state } = useApp();

  return (
    <aside className={`flex flex-col bg-white dark:bg-[#0f0f1a] border-r border-slate-200 dark:border-white/10 h-screen sticky top-0 transition-all duration-300 z-50 overflow-hidden ${collapsed ? "w-[64px]" : "w-[240px] max-md:-ml-[240px]"}`}>
      <div className="flex items-center gap-3 p-4 border-b border-slate-200 dark:border-white/10 h-[60px] overflow-hidden shrink-0">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white shrink-0 shadow-lg shadow-indigo-500/20">
          <TrendingUp size={18} />
        </div>
        {!collapsed && (
          <span className="font-outfit text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent whitespace-nowrap">
            FinanceIQ
          </span>
        )}
      </div>

      <nav className="flex-1 p-3 flex flex-col gap-1.5 overflow-x-hidden">
        {NAV_ITEMS.map(({ to, icon: Icon, label, adminOnly }) => {
          if (adminOnly && state.role !== "admin") return null;
          
          return (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 whitespace-nowrap overflow-hidden ${
                  isActive 
                    ? "bg-indigo-50 text-indigo-600 shadow-[inset_3px_0_0_#4f46e5] dark:bg-indigo-500/10 dark:text-indigo-400 dark:shadow-[inset_3px_0_0_#6366f1]" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-slate-200"
                }`
              }
            >
              <Icon size={18} className="shrink-0" />
              {!collapsed && <span>{label}</span>}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 dark:border-white/10 p-3 shrink-0">
        <RoleSwitcher collapsed={collapsed} />
      </div>
    </aside>
  );
}
