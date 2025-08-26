export default function Tag({ value, positiveWhen = 'greater', threshold = 0 }) {
  const num = Number(value)
  const isPositive = positiveWhen === 'greater' ? num > threshold : num < threshold
  return (
    <span className={`badge ${isPositive ? 'positive' : 'negative'}`} title={`Threshold ${threshold}`}>
      <span className="dot" />
      {isPositive ? 'Good' : 'Needs Attention'}
    </span>
  )
}
