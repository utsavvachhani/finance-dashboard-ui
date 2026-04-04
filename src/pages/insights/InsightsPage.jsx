import { useEffect } from "react";
import { useApp } from "../../context/AppContext";
import { getInsights } from "../../api/financeApi";
import InsightsPanel from "../../components/insights/InsightsPanel";
import SpendingBreakdown from "../../components/insights/SpendingBreakdown";

export default function InsightsPage() {
  const { state, dispatch } = useApp();

  useEffect(() => {
    async function load() {
      dispatch({ type: "SET_LOADING", payload: { insights: true } });
      try {
        const res = await getInsights();
        dispatch({ type: "SET_INSIGHTS", payload: res.data });
      } catch (e) {
        dispatch({ type: "SET_ERROR", payload: e.message });
      } finally {
        dispatch({ type: "SET_LOADING", payload: { insights: false } });
      }
    }
    load();
  }, [state.transactions, dispatch]);

  return (
    <div className="page-content">
      <div className="page-header">
        <h1 className="page-title">Insights</h1>
        <p className="page-subtitle">Smart observations from your financial data</p>
      </div>

      <InsightsPanel insights={state.insights} loading={state.loading.insights} large />
      <SpendingBreakdown data={state.breakdownData} />
    </div>
  );
}
