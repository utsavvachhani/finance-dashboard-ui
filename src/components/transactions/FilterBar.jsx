import { useApp } from "../../context/AppContext";
import { CATEGORIES } from "../../data/mockData";
import { Search, SlidersHorizontal } from "lucide-react";

export default function FilterBar() {
  const { state, setFilters } = useApp();
  const { filters } = state;

  return (
    <div className="filter-bar glass-card">
      {/* Search */}
      <div className="filter-bar__search">
        <Search size={16} className="filter-bar__search-icon" />
        <input
          id="txn-search"
          type="text"
          placeholder="Search transactions…"
          className="filter-bar__input"
          value={filters.search}
          onChange={(e) => setFilters({ search: e.target.value })}
        />
      </div>

      <div className="filter-bar__controls">
        <SlidersHorizontal size={15} className="filter-bar__ctrl-icon" />

        {/* Type filter */}
        <select
          id="txn-type-filter"
          className="filter-bar__select"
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
          className="filter-bar__select"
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
          className="filter-bar__select"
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
