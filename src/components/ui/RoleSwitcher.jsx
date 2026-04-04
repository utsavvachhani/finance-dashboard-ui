import { useApp } from "../../context/AppContext";
import { Shield, Eye } from "lucide-react";

export default function RoleSwitcher({ collapsed }) {
  const { state, setRole } = useApp();
  const isAdmin = state.role === "admin";

  return (
    <div className={`role-switcher ${collapsed ? "role-switcher--collapsed" : ""}`}>
      {!collapsed && (
        <p className="role-switcher__label">Switch Role</p>
      )}
      <div className="role-switcher__toggle" role="group" aria-label="Switch role">
        <button
          id="role-viewer-btn"
          className={`role-btn ${!isAdmin ? "role-btn--active" : ""}`}
          onClick={() => setRole("viewer")}
          title="Viewer"
        >
          <Eye size={14} />
          {!collapsed && <span>Viewer</span>}
        </button>
        <button
          id="role-admin-btn"
          className={`role-btn ${isAdmin ? "role-btn--active role-btn--admin" : ""}`}
          onClick={() => setRole("admin")}
          title="Admin"
        >
          <Shield size={14} />
          {!collapsed && <span>Admin</span>}
        </button>
      </div>
    </div>
  );
}
