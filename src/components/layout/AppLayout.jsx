import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header  from "./Header";

export default function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={`grid min-h-screen transition-[grid-template-columns] duration-300 ease-in-out ${collapsed ? "grid-cols-[64px_1fr]" : "grid-cols-[240px_1fr] max-md:grid-cols-[0_1fr]"}`}>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      <div className="flex flex-col overflow-hidden min-w-0">
        <Header onSidebarToggle={() => setCollapsed((c) => !c)} />
        <main className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
