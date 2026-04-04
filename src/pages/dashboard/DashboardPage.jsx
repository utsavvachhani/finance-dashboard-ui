import { useEffect } from "react";
import { useApp } from "../../context/AppContext";
import {
  getSummary,
  getBalanceTrend,
  getCategoryBreakdown,
  getInsights,
  getSubcategoryComparison,
} from "../../api/financeApi";
import SummaryCards   from "../../components/cards/SummaryCards";
import BalanceTrend   from "../../components/charts/BalanceTrend";
import CategoryPie    from "../../components/charts/CategoryPie";
import SubcategoryComparison from "../../components/charts/SubcategoryComparison";
import InsightsPanel  from "../../components/insights/InsightsPanel";

export default function DashboardPage() {
  const { state, dispatch } = useApp();

  useEffect(() => {
    async function load() {
      dispatch({ type: "SET_LOADING", payload: { summary: true, charts: true, insights: true } });
      try {
        const [summaryRes, trendRes, breakdownRes, insightsRes, compRes] = await Promise.all([
          getSummary(state.activeUser),
          getBalanceTrend(state.activeUser),
          getCategoryBreakdown(state.activeUser),
          getInsights(state.activeUser),
          getSubcategoryComparison(state.activeUser),
        ]);
        dispatch({ type: "SET_SUMMARY",    payload: summaryRes.data });
        dispatch({ type: "SET_TREND",      payload: trendRes.data });
        dispatch({ type: "SET_BREAKDOWN",  payload: breakdownRes.data });
        dispatch({ type: "SET_INSIGHTS",   payload: insightsRes.data });
        dispatch({ type: "SET_COMPARISON", payload: compRes.data });
      } catch (e) {
        dispatch({ type: "SET_ERROR", payload: e.message });
      } finally {
        dispatch({ type: "SET_LOADING", payload: { summary: false, charts: false, insights: false } });
      }
    }
    load();
  }, [state.activeUser, state.transactions, dispatch]);

  return (
    <>
      <div className="flex flex-col gap-1 mb-2">
        <h1 className="text-2xl font-bold font-outfit tracking-tight text-slate-900 dark:text-slate-100">Dashboard</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Your financial overview at a glance</p>
      </div>

      <SummaryCards summary={state.summary} loading={state.loading.summary} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <BalanceTrend data={state.trendData} loading={state.loading.charts} />
        <CategoryPie  data={state.breakdownData} loading={state.loading.charts} />
      </div>

      <div className="w-full">
        <SubcategoryComparison data={state.comparisonData} loading={state.loading.charts} />
      </div>

      <InsightsPanel insights={state.insights} loading={state.loading.insights} />
    </>
  );
}
