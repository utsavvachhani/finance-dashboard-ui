import { useEffect } from "react";
import { useApp } from "../../context/AppContext";
import {
  getSummary,
  getTransactions,
  getBalanceTrend,
  getCategoryBreakdown,
  getInsights,
} from "../../api/financeApi";
import SummaryCards   from "../../components/cards/SummaryCards";
import BalanceTrend   from "../../components/charts/BalanceTrend";
import CategoryPie    from "../../components/charts/CategoryPie";
import InsightsPanel  from "../../components/insights/InsightsPanel";

export default function DashboardPage() {
  const { state, dispatch } = useApp();

  useEffect(() => {
    async function load() {
      dispatch({ type: "SET_LOADING", payload: { summary: true, charts: true } });
      try {
        const [summaryRes, trendRes, breakdownRes, insightsRes] = await Promise.all([
          getSummary(),
          getBalanceTrend(),
          getCategoryBreakdown(),
          getInsights(),
        ]);
        dispatch({ type: "SET_SUMMARY",   payload: summaryRes.data });
        dispatch({ type: "SET_TREND",     payload: trendRes.data });
        dispatch({ type: "SET_BREAKDOWN", payload: breakdownRes.data });
        dispatch({ type: "SET_INSIGHTS",  payload: insightsRes.data });
      } catch (e) {
        dispatch({ type: "SET_ERROR", payload: e.message });
      } finally {
        dispatch({ type: "SET_LOADING", payload: { summary: false, charts: false } });
      }
    }
    load();
  }, [state.transactions, dispatch]);

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
        <p className="page-subtitle">Your financial overview at a glance</p>
      </div>

      {/* Summary Cards */}
      <SummaryCards summary={state.summary} loading={state.loading.summary} />

      {/* Charts Row */}
      <div className="charts-grid">
        <BalanceTrend data={state.trendData} loading={state.loading.charts} />
        <CategoryPie  data={state.breakdownData} loading={state.loading.charts} />
      </div>

      {/* Insights */}
      <InsightsPanel insights={state.insights} loading={state.loading.insights} />
    </div>
  );
}
