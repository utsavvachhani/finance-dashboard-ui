import { useApp } from "../../context/AppContext";
import { CATEGORIES } from "../../data/mockData";
import { Search, SlidersHorizontal } from "lucide-react";

export default function FilterBar() {
  const { state, setFilters } = useApp();
  const { filters } = state;

  return (
    <div className="glass-card flex flex-wrap items-center gap-4 py-3.5 px-5 z-10 w-full mb-2">
      {/* Search */}
      <div className="relative flex-1 min-w-[200px] group">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none group-focus-within:text-indigo-500 dark:group-focus-within:text-indigo-400 transition-colors" />
        <input
          id="txn-search"
          type="text"
          placeholder="Search transactions…"
          className="w-full bg-slate-50 hover:bg-slate-100 border border-slate-200 dark:bg-white/[0.02] dark:hover:bg-white/[0.04] dark:border-white/10 rounded-lg py-2.5 pr-3 pl-9 text-sm text-slate-900 dark:text-slate-100 outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:border-indigo-500/50 focus:bg-white dark:focus:bg-white/5 focus:shadow-[0_0_0_2px_rgba(99,102,241,0.1)]"
          value={filters.search}
          onChange={(e) => setFilters({ search: e.target.value })}
        />
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 hide-scrollbar flex-nowrap w-full sm:w-auto">
        <div className="flex items-center gap-1.5 px-2 text-slate-500 border-r border-slate-200 dark:border-white/10 mr-1 py-1 shrink-0">
          <SlidersHorizontal size={15} />
          <span className="text-xs font-semibold uppercase tracking-wider hidden md:block">Filters</span>
        </div>

        {/* Type filter */}
        <select
          id="txn-type-filter"
          className="bg-slate-50 hover:bg-slate-100 border border-slate-200 dark:bg-white/5 dark:hover:bg-white/10 dark:border-white/10 rounded-lg py-2 pl-3 pr-8 text-sm text-slate-700 dark:text-slate-200 outline-none cursor-pointer transition-colors focus:border-indigo-500 appearance-none [&>option]:bg-white dark:[&>option]:bg-[#14142a] shrink-0"
          style={{ backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%2394a3b8' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3E%3C/svg%3E\")", backgroundPosition: "right 0.2rem center", backgroundRepeat: "no-repeat", backgroundSize: "1.5em 1.5em" }}
          value={filters.type}
          onChange={(e) => setFilters({ type: e.target.value })}
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {/* Category filter */}
        <select
          id="txn-category-filter"
          className="bg-slate-50 hover:bg-slate-100 border border-slate-200 dark:bg-white/5 dark:hover:bg-white/10 dark:border-white/10 rounded-lg py-2 pl-3 pr-8 text-sm text-slate-700 dark:text-slate-200 outline-none cursor-pointer transition-colors focus:border-indigo-500 appearance-none [&>option]:bg-white dark:[&>option]:bg-[#14142a] shrink-0"
          style={{ backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%2394a3b8' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3E%3C/svg%3E\")", backgroundPosition: "right 0.2rem center", backgroundRepeat: "no-repeat", backgroundSize: "1.5em 1.5em" }}
          value={filters.category}
          onChange={(e) => setFilters({ category: e.target.value })}
        >
          <option value="all">All Categories</option>
          {[...CATEGORIES.income, ...CATEGORIES.expense].map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        {/* Sort */}
        <select
          id="txn-sort-filter"
          className="bg-slate-50 hover:bg-slate-100 border border-slate-200 dark:bg-white/5 dark:hover:bg-white/10 dark:border-white/10 rounded-lg py-2 pl-3 pr-8 text-sm text-slate-700 dark:text-slate-200 outline-none cursor-pointer transition-colors focus:border-indigo-500 appearance-none [&>option]:bg-white dark:[&>option]:bg-[#14142a] shrink-0"
          style={{ backgroundImage: "url(\"data:image/svg+xml;charset=utf-8,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3E%3Cpath stroke='%2394a3b8' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3E%3C/svg%3E\")", backgroundPosition: "right 0.2rem center", backgroundRepeat: "no-repeat", backgroundSize: "1.5em 1.5em" }}
          value={`${filters.sortBy}-${filters.sortOrder}`}
          onChange={(e) => {
            const [sortBy, sortOrder] = e.target.value.split("-");
            setFilters({ sortBy, sortOrder });
          }}
        >
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-desc">Amount ↓</option>
          <option value="amount-asc">Amount ↑</option>
        </select>
      </div>
    </div>
  );
}
