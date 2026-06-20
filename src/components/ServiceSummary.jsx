export default function ServiceSummary({ serviceSummary }) {
  if (!serviceSummary) return null

  const rows = [
    { label: 'Service', value: serviceSummary.service },
    { label: 'Your Referrals', value: serviceSummary.yourReferrals },
    { label: 'Active Referrals', value: serviceSummary.activeReferrals },
    { label: 'Total Ref. Earnings', value: serviceSummary.totalRefEarnings },
  ]

  return (
    <section className="card" aria-label="Service summary">
      <h2 className="section-title">Service summary</h2>
      <div className="service-summary-grid">
        {rows.map((row) => (
          <div key={row.label} className="service-summary-item">
            <span className="service-summary-label">{row.label}</span>
            <span className="service-summary-value">{row.value}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
