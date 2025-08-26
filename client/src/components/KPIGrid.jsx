import MetricCard from './MetricCard'
import Tag from './Tag'
import { fmtPct, fmtUSD } from '../utils/format'

export default function KPIGrid({ summary, plBreakdown }) {
  const pf = summary.profitFactor === null ? '∞' : summary.profitFactor.toFixed(2)

  return (
    <div className="grid" style={{ marginBottom: 16 }}>
      <div className="card" style={{ gridColumn: 'span 3' }}>
        <h3>Win Rate</h3>
        <div className="row">
          <div className="value">{fmtPct(summary.winRate)}</div>
          <Tag value={summary.winRate} positiveWhen="greater" threshold={50} />
        </div>
        <div className="tooltip">% profitable trades</div>
      </div>

      <div className="card" style={{ gridColumn: 'span 3' }}>
        <h3>Profit Factor</h3>
        <div className="row">
          <div className="value">{pf}</div>
          <Tag value={summary.profitFactor ?? 99} positiveWhen="greater" threshold={1} />
        </div>
        <div className="tooltip">Gross profit / Gross loss</div>
      </div>

      <div className="card" style={{ gridColumn: 'span 3' }}>
        <h3>Average Return</h3>
        <div className="row">
          <div className="value">{fmtPct(summary.averageReturnPct)}</div>
          <Tag value={summary.averageReturnPct} positiveWhen="greater" threshold={0} />
        </div>
      </div>

      <div className="card" style={{ gridColumn: 'span 3' }}>
        <h3>Max Drawdown</h3>
        <div className="row">
          <div className="value">{fmtPct(summary.maxDrawdownPct)}</div>
          <Tag value={summary.maxDrawdownPct} positiveWhen="less" threshold={20} />
        </div>
      </div>

      <MetricCard title="Total Trades" value={summary.totalTrades} />
      <MetricCard title="Winning Trades" value={summary.winningTrades} />
      <MetricCard title="Losing Trades" value={summary.losingTrades} />
      <MetricCard title="Longest Win Streak" value={summary.longestWinStreak} />
      <MetricCard title="Longest Loss Streak" value={summary.longestLossStreak} />

      <div className="card" style={{ gridColumn: 'span 3' }}>
        <h3>Sharpe Ratio</h3>
        <div className="row">
          <div className="value">{summary.sharpeRatio.toFixed(2)}</div>
          <Tag value={summary.sharpeRatio} positiveWhen="greater" threshold={1} />
        </div>
      </div>

      <div className="card" style={{ gridColumn: 'span 9' }}>
        <h3>P/L Breakdown</h3>
        <div className="row" style={{ gap: 24 }}>
          <div>
            <div className="tooltip">Gross Profit</div>
            <div className="value">{fmtUSD(plBreakdown.grossProfit)}</div>
          </div>
          <div>
            <div className="tooltip">Gross Loss</div>
            <div className="value">{fmtUSD(plBreakdown.grossLoss)}</div>
          </div>
          <div>
            <div className="tooltip">Net P/L</div>
            <div className="row">
              <div className="value">{fmtUSD(plBreakdown.netPL)}</div>
              <Tag value={plBreakdown.netPL} positiveWhen="greater" threshold={0} />
            </div>
          </div>
          <div>
            <div className="tooltip">Net P/L %</div>
            <div className="row">
              <div className="value">{fmtPct(plBreakdown.netPLPct)}</div>
              <Tag value={plBreakdown.netPLPct} positiveWhen="greater" threshold={0} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
