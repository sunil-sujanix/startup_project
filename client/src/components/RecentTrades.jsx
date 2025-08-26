import { fmtPct, fmtUSD } from '../utils/format'

export default function RecentTrades({ trades, currency }) {
  return (
    <div className="card" style={{ gridColumn: 'span 12' }}>
      <h3>Recent 10 Trades</h3>
      <table className="table">
        <thead>
          <tr>
            <th>#</th>
            <th>Date</th>
            <th>Direction</th>
            <th>Return %</th>
            <th>P/L ({currency})</th>
            <th>Result</th>
          </tr>
        </thead>
        <tbody>
          {trades.map((t) => (
            <tr key={t.id}>
              <td>{t.id}</td>
              <td>{t.date}</td>
              <td style={{ textTransform: 'capitalize' }}>{t.direction}</td>
              <td style={{ color: t.returnPct >= 0 ? 'var(--green)' : 'var(--red)' }}>{fmtPct(t.returnPct)}</td>
              <td style={{ color: t.pnl >= 0 ? 'var(--green)' : 'var(--red)' }}>{fmtUSD(t.pnl)}</td>
              <td>{t.isWin ? 'Win' : 'Loss'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
