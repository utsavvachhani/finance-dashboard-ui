import { useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { getInsights, getCategoryBreakdown } from "../../api/financeApi";
import InsightsPanel from "../../components/insights/InsightsPanel";
import SpendingBreakdown from "../../components/insights/SpendingBreakdown";

export default function InsightsPage() {
  const { state, dispatch } = useApp();

  useEffect(() => {
    async function load() {
      dispatch({ type: "SET_LOADING", payload: { insights: true, charts: true } });
      try {
        const [insightsRes, breakdownRes] = await Promise.all([
          getInsights(state.activeUser),
          getCategoryBreakdown(state.activeUser),
        ]);
        dispatch({ type: "SET_INSIGHTS", payload: insightsRes.data });
        dispatch({ type: "SET_BREAKDOWN", payload: breakdownRes.data });
      } catch (e) {
        dispatch({ type: "SET_ERROR", payload: e.message });
      } finally {
        dispatch({ type: "SET_LOADING", payload: { insights: false, charts: false } });
      }
    }
    load();
  }, [state.activeUser, state.transactions, dispatch]);

  return (
    <>
      <div className="flex flex-col gap-1 mb-2">
        <h1 className="text-2xl font-bold font-outfit tracking-tight text-slate-900 dark:text-slate-100">Financial Insights</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Smart observations and deep dive into your spending habits</p>
      </div>

      <InsightsPanel insights={state.insights} loading={state.loading.insights} large />
      
      {!state.loading.charts && (
        <div className="max-w-3xl w-full">
          <SpendingBreakdown data={state.breakdownData} />
        </div>
      )}
    </>
  );
}
