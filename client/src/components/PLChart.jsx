import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { fmtUSD } from '../utils/format'

export default function PLChart({ data }) {
  return (
    <div className="card" style={{ gridColumn: 'span 12' }}>
      <h3>Equity Curve (P/L)</h3>
      <div style={{ width: '100%', height: 320 }}>
        <ResponsiveContainer>
          <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis dataKey="t" stroke="#94a3b8" tick={{ fontSize: 12 }} />
            <YAxis stroke="#94a3b8" tickFormatter={(v) => fmtUSD(v)} tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{ background: '#111827', border: '1px solid rgba(255,255,255,0.08)' }}
              labelStyle={{ color: '#e5e7eb' }}
              formatter={(value) => [fmtUSD(value), 'Equity']}
            />
            <Line type="monotone" dataKey="equity" stroke="#22d3ee" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="tooltip">Hover for exact values</div>
    </div>
  )
}
