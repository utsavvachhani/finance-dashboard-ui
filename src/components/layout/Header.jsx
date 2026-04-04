import { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Menu, Sun, Moon, Users, ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useApp, USERS } from "../../context/AppContext";

const PAGE_TITLES = {
  "/":             { title: "Dashboard",    subtitle: "Your financial overview" },
  "/transactions": { title: "Transactions", subtitle: "Track every rupee" },
  "/insights":     { title: "Insights",     subtitle: "Smart observations" },
};

export default function Header({ onSidebarToggle }) {
  const location = useLocation();
  const { state, toggleTheme, setActiveUser } = useApp();
  const page = PAGE_TITLES[location.pathname] || { title: "Finance IQ", subtitle: "" };
  
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
        {/* Custom Premium Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 dark:bg-white/5 dark:hover:bg-white/10 dark:border-white/10 rounded-lg px-3 py-1.5 transition-colors cursor-pointer outline-none"
          >
            <Users size={14} className="text-slate-500 dark:text-slate-400" />
            <span className="text-sm font-semibold capitalize text-slate-800 dark:text-slate-200">{state.activeUser}</span>
            <ChevronDown size={14} className={`text-slate-400 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`} />
          </button>

          <AnimatePresence>
            {dropdownOpen && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="absolute top-full right-0 mt-2 w-40 bg-white dark:bg-[#1a1a2e] border border-slate-200 dark:border-white/10 rounded-xl shadow-xl dark:shadow-[0_10px_40px_rgba(0,0,0,0.5)] overflow-hidden z-50 origin-top-right flex flex-col py-1.5"
              >
                {USERS.map((user) => (
                  <button
                    key={user}
                    onClick={() => {
                      setActiveUser(user);
                      setDropdownOpen(false);
                    }}
                    className={`flex items-center justify-between w-full px-4 py-2.5 text-sm font-medium transition-colors outline-none cursor-pointer ${
                      state.activeUser === user
                        ? "bg-indigo-50/50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400"
                        : "text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-white/5"
                    }`}
                  >
                    <span className="capitalize">{user}</span>
                    {state.activeUser === user && <Check size={14} />}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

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
      </div>
    </header>
  );
}
