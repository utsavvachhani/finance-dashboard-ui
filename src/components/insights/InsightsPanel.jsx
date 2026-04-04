import { motion } from "framer-motion";
import Skeleton from "../ui/Skeleton";

const TREND_COLORS = {
  positive: "insight--green",
  warning:  "insight--amber",
  up:       "insight--rose",
  down:     "insight--green",
  neutral:  "insight--blue",
};

export default function InsightsPanel({ insights, loading, large }) {
  if (loading) {
    return (
      <div className={`insights-grid ${large ? "insights-grid--large" : ""}`}>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="glass-card insight-card">
            <Skeleton className="h-8 w-8 mb-3 rounded-full" />
            <Skeleton className="h-4 w-28 mb-2" />
            <Skeleton className="h-6 w-20" />
          </div>
        ))}
      </div>
    );
  }

  if (!insights?.length) {
    return (
      <div className="glass-card insights-empty">
        <p>Not enough data to generate insights yet.</p>
      </div>
    );
  }

  return (
    <>
      <h3 className="section-title">📊 Insights</h3>
      <div className={`insights-grid ${large ? "insights-grid--large" : ""}`}>
        {insights.map((insight, i) => (
          <motion.div
            key={insight.id}
            className={`glass-card insight-card ${TREND_COLORS[insight.trend] || ""}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <span className="insight-card__icon">{insight.icon}</span>
            <p  className="insight-card__title">{insight.title}</p>
            <p  className="insight-card__value">{insight.value}</p>
            <p  className="insight-card__detail">{insight.detail}</p>
          </motion.div>
        ))}
      </div>
    </>
  );
}
