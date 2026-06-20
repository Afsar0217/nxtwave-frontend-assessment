const METRIC_ICONS = {
  balance: '$',
  discountPct: '%',
  totalRef: '🔗',
  discountAmt: '⏳',
  commissionAmt: '%',
  totalEarn: '💰',
  commissionDisc: '👥',
  bankTransfer: '⇄',
}

export default function OverviewMetrics({ metrics = [] }) {
  return (
    <section className="card" role="region" aria-label="Overview metrics">
      <h2 className="section-title">Overview</h2>
      <div className="metrics-grid">
        {metrics.map((metric) => (
          <div key={metric.id} className="metric-card">
            <span className="metric-icon" aria-hidden="true">
              {METRIC_ICONS[metric.id] ?? '•'}
            </span>
            <span className="metric-value">{metric.value}</span>
            <span className="metric-label">{metric.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
