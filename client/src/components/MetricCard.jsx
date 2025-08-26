export default function MetricCard({ title, value, hint }) {
  return (
    <div className="card" title={hint}>
      <h3>{title}</h3>
      <div className="value">{value}</div>
      {hint && <div className="tooltip">{hint}</div>}
    </div>
  )
}
