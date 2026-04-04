import { formatCurrency } from "../../utils/helpers";

export default function SpendingBreakdown({ data }) {
  if (!data?.length) return null;

  const total = data.reduce((acc, d) => acc + d.value, 0);

  return (
    <div className="glass-card spending-breakdown">
      <h3 className="chart-title">Category-wise Breakdown</h3>
      <div className="breakdown-list">
        {data
          .sort((a, b) => b.value - a.value)
          .map((item) => {
            const pct = ((item.value / total) * 100).toFixed(1);
            return (
              <div key={item.name} className="breakdown-item">
                <div className="breakdown-item__meta">
                  <span
                    className="breakdown-item__dot"
                    style={{ background: item.color }}
                  />
                  <span className="breakdown-item__name">{item.name}</span>
                  <span className="breakdown-item__pct">{pct}%</span>
                  <span className="breakdown-item__amount">{formatCurrency(item.value)}</span>
                </div>
                <div className="breakdown-bar">
                  <div
                    className="breakdown-bar__fill"
                    style={{ width: `${pct}%`, background: item.color }}
                  />
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}
