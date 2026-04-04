import { useApp } from "../../context/AppContext";
import { Shield, Eye } from "lucide-react";

export default function RoleSwitcher({ collapsed }) {
  const { state, setRole } = useApp();
  const isAdmin = state.role === "admin";

  return (
    <div className={`flex flex-col gap-2 ${collapsed ? "items-center" : ""}`}>
      {!collapsed && (
        <p className="text-[0.65rem] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider pl-1">Switch Role</p>
      )}
      <div className="flex gap-1.5 w-full flex-wrap">
        <button
          onClick={() => setRole("viewer")}
          title="Viewer"
          className={`flex-1 flex items-center justify-center gap-1.5 p-2 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
            !isAdmin 
              ? "bg-slate-800 text-white border-slate-700 shadow-sm dark:bg-white/10 dark:text-slate-100 dark:border-white/20" 
              : "bg-slate-50 text-slate-500 border-slate-200 hover:text-slate-700 hover:border-slate-300 dark:bg-white/5 dark:text-slate-400 dark:border-white/5 dark:hover:text-slate-200 dark:hover:border-white/10"
          }`}
        >
          <Eye size={14} />
          {!collapsed && <span>Viewer</span>}
        </button>
        <button
          onClick={() => setRole("admin")}
          title="Admin"
          className={`flex-1 flex items-center justify-center gap-1.5 p-2 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
            isAdmin 
              ? "bg-indigo-600 text-white border-indigo-700 shadow-sm dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-500/30" 
              : "bg-slate-50 text-slate-500 border-slate-200 hover:text-slate-700 hover:border-slate-300 dark:bg-white/5 dark:text-slate-400 dark:border-white/5 dark:hover:text-slate-200 dark:hover:border-white/10"
          }`}
        >
          <Shield size={14} />
          {!collapsed && <span>Admin</span>}
        </button>
      </div>
    </div>
  );
}
