import { useLocation } from "react-router-dom";
import { Bell, Menu } from "lucide-react";
import { useApp } from "../../context/AppContext";

const PAGE_TITLES = {
  "/":             { title: "Dashboard",    subtitle: "Your financial overview" },
  "/transactions": { title: "Transactions", subtitle: "Track every rupee" },
  "/insights":     { title: "Insights",     subtitle: "Smart observations" },
};

export default function Header({ onSidebarToggle }) {
  const location = useLocation();
  const { state } = useApp();
  const page = PAGE_TITLES[location.pathname] || { title: "Finance IQ", subtitle: "" };

  return (
    <header className="header">
      <div className="header__left">
        <button
          id="sidebar-toggle-btn"
          className="header__menu-btn"
          onClick={onSidebarToggle}
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </button>
        <div className="header__titles">
          <h2 className="header__title">{page.title}</h2>
          <p className="header__subtitle">{page.subtitle}</p>
        </div>
      </div>

      <div className="header__right">
        {/* Role badge */}
        <span className={`role-badge role-badge--${state.role}`}>
          {state.role === "admin" ? "👑 Admin" : "👁 Viewer"}
        </span>

        {/* Notification bell  */}
        <button className="header__icon-btn" aria-label="Notifications">
          <Bell size={18} />
        </button>

        {/* Avatar */}
        <div className="header__avatar">U</div>
      </div>
    </header>
  );
}
