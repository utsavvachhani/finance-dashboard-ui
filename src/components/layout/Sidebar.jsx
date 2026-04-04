import { NavLink, useLocation } from "react-router-dom";
import { LayoutDashboard, ArrowLeftRight, Lightbulb, TrendingUp } from "lucide-react";
import RoleSwitcher from "../ui/RoleSwitcher";

const NAV_ITEMS = [
  { to: "/",             icon: LayoutDashboard, label: "Dashboard" },
  { to: "/transactions", icon: ArrowLeftRight,  label: "Transactions" },
  { to: "/insights",     icon: Lightbulb,       label: "Insights" },
];

export default function Sidebar({ collapsed, onToggle }) {
  return (
    <aside className={`sidebar ${collapsed ? "sidebar--collapsed" : ""}`}>
      {/* Logo */}
      <div className="sidebar__logo">
        <div className="sidebar__logo-icon">
          <TrendingUp size={20} />
        </div>
        {!collapsed && <span className="sidebar__logo-text">FinanceIQ</span>}
      </div>

      {/* Navigation */}
      <nav className="sidebar__nav">
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `sidebar__link ${isActive ? "sidebar__link--active" : ""}`
            }
          >
            <Icon size={18} className="sidebar__link-icon" />
            {!collapsed && <span className="sidebar__link-label">{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Role switcher at bottom */}
      <div className="sidebar__footer">
        <RoleSwitcher collapsed={collapsed} />
      </div>
    </aside>
  );
}
