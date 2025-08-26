import { useEffect, useState } from 'react'
import { fetchAnalytics } from './api'
import KPIGrid from './components/KPIGrid'
import PLChart from './components/PLChart'
import WinRateGauge from './components/WinRateGauge'
import RecentTrades from './components/RecentTrades'

export default function App() {
  const [state, setState] = useState({ loading: true, error: null, data: null })

  useEffect(() => {
    (async () => {
      try {
        const res = await fetchAnalytics()
        if (!res.success) throw new Error(res.message || 'Request failed')
        setState({ loading: false, error: null, data: res.data })
      } catch (err) {
        setState({ loading: false, error: err.message, data: null })
      }
    })()
  }, [])

  if (state.loading) return <div className="container">Loading analytics…</div>
  if (state.error) return <div className="container">Error: {state.error}</div>

  const { summary, plBreakdown, equityCurve, recent10Trades, currency } = {
    ...state.data,
    currency: state.data.currency || 'USD'
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Mini Analytics Dashboard</h1>
        <div className="sub">Snapshot of trading performance</div>
      </div>

      <KPIGrid summary={summary} plBreakdown={plBreakdown} />
      <div className="grid" style={{ marginBottom: 16 }}>
        <WinRateGauge value={summary.winRate} />
      </div>

      <div className="grid">
        <PLChart data={equityCurve} />
        <RecentTrades trades={recent10Trades} currency={currency} />
      </div>
    </div>
  )
}
