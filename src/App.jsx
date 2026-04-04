import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppProvider } from "./context/AppContext";
import AppLayout         from "./components/layout/AppLayout";
import DashboardPage     from "./pages/dashboard/DashboardPage";
import TransactionsPage  from "./pages/transactions/TransactionsPage";
import InsightsPage      from "./pages/insights/InsightsPage";
import ComparePage       from "./pages/compare/ComparePage";

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index          element={<DashboardPage />}    />
            <Route path="transactions" element={<TransactionsPage />} />
            <Route path="insights"     element={<InsightsPage />}     />
            <Route path="compare"      element={<ComparePage />}      />
            {/* Catch-all → redirect home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
