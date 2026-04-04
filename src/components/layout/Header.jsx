import { useLocation } from "react-router-dom";
import { Bell, Menu, Sun, Moon } from "lucide-react";
import { useApp } from "../../context/AppContext";

const PAGE_TITLES = {
  "/":             { title: "Dashboard",    subtitle: "Your financial overview" },
  "/transactions": { title: "Transactions", subtitle: "Track every rupee" },
  "/insights":     { title: "Insights",     subtitle: "Smart observations" },
};

export default function Header({ onSidebarToggle }) {
  const location = useLocation();
  const { state, toggleTheme } = useApp();
  const page = PAGE_TITLES[location.pathname] || { title: "Finance IQ", subtitle: "" };

  return (
    <header className="h-[60px] shrink-0 flex items-center justify-between px-6 bg-white/80 dark:bg-[#0f0f1a]/80 border-b border-slate-200 dark:border-white/10 backdrop-blur-md sticky top-0 z-40 transition-colors duration-300">
      <div className="flex items-center gap-4">
        <button
          onClick={onSidebarToggle}
          className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 hover:border-indigo-500/50 hover:bg-slate-50 dark:hover:bg-white/5 transition-all outline-none cursor-pointer"
        >
          <Menu size={18} />
        </button>
        <div className="flex flex-col">
          <h2 className="text-[0.95rem] font-semibold font-outfit text-slate-900 dark:text-slate-100 leading-tight">{page.title}</h2>
          <p className="text-[0.7rem] text-slate-500">{page.subtitle}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button 
          onClick={toggleTheme}
          className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-white/5 transition-all outline-none cursor-pointer group"
          aria-label="Toggle dark mode"
        >
          {state.theme === "dark" 
            ? <Sun size={16} className="group-hover:scale-110 transition-transform text-amber-400" />
            : <Moon size={16} className="group-hover:scale-110 transition-transform text-indigo-500" />
          }
        </button>

        <span className={`px-2.5 py-1 rounded-full text-[0.7rem] font-semibold border ${
          state.role === "admin" 
            ? "bg-indigo-50 text-indigo-600 border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-400 dark:border-indigo-500/30" 
            : "bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-500/10 dark:text-slate-400 dark:border-white/10"
        }`}>
          {state.role === "admin" ? "👑 Admin" : "👁 Viewer"}
        </span>

        <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-white/5 transition-all outline-none cursor-pointer">
          <Bell size={16} />
        </button>

        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-xs font-bold text-white shadow-md shadow-indigo-500/20">
          U
        </div>
      </div>
    </header>
  );
}
