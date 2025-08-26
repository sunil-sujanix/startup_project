import { RadialBarChart, RadialBar, PolarAngleAxis, ResponsiveContainer } from 'recharts'

export default function WinRateGauge({ value }) {
  const chartData = [{ name: 'WinRate', value: value, fill: '#22d3ee' }]
  return (
    <div className="card" style={{ gridColumn: 'span 4' }}>
      <h3>Win Rate Gauge</h3>
      <div style={{ width: '100%', height: 240 }}>
        <ResponsiveContainer>
          <RadialBarChart cx="50%" cy="50%" innerRadius="70%" outerRadius="100%" barSize={12} data={chartData} startAngle={180} endAngle={0}>
            <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
            <RadialBar dataKey="value" angleAxisId={0} cornerRadius={12} />
          </RadialBarChart>
        </ResponsiveContainer>
      </div>
      <div className="value">{value.toFixed(2)}%</div>
    </div>
  )
}
