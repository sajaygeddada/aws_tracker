import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell
} from 'recharts'
import { SECTIONS } from '../data.js'

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="rounded-xl border border-border px-4 py-2 text-xs font-display"
        style={{ background: '#0D1424', borderColor: '#00D4FF44' }}>
        <div className="text-muted mb-1">{label}</div>
        <div className="text-accent">{payload[0].value} min</div>
      </div>
    )
  }
  return null
}

export default function WeeklyChart({ logs }) {
  // Build data: group minutes by week based on sections
  const sectionWeekMap = Object.fromEntries(SECTIONS.map(s => [s.code, s.week]))

  const data = Array.from({ length: 10 }, (_, i) => {
    const wk = i + 1
    const mins = logs
      .filter(l => {
        const code = l.section?.split(' –')[0]?.trim()
        return sectionWeekMap[code] === wk
      })
      .reduce((s, l) => s + (l.minutes || 0), 0)
    return { week: `Wk ${wk}`, minutes: mins, target: 300 }
  })

  const maxVal = Math.max(...data.map(d => d.minutes), 300)

  return (
    <div className="rounded-2xl border border-border p-6 glow-border"
      style={{ background: 'linear-gradient(135deg, #0D1424, #111827)' }}>
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-accent" />
          <h2 className="font-display text-sm tracking-widest text-accent uppercase">Weekly Study Minutes</h2>
        </div>
        <div className="flex items-center gap-3 text-[10px] font-display text-muted">
          <span className="flex items-center gap-1"><span className="inline-block w-3 h-1 rounded bg-accent" /> Actual</span>
          <span className="flex items-center gap-1"><span className="inline-block w-3 h-0.5 rounded bg-border" /> Target (5h)</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} margin={{ top: 4, right: 0, left: -28, bottom: 0 }} barSize={22}>
          <XAxis dataKey="week" tick={{ fill: '#4B6280', fontSize: 10, fontFamily: 'Space Mono' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#4B6280', fontSize: 10, fontFamily: 'Space Mono' }} axisLine={false} tickLine={false} domain={[0, maxVal + 60]} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: '#00D4FF08' }} />
          <Bar dataKey="minutes" radius={[4, 4, 0, 0]}>
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.minutes > 0 ? '#00D4FF' : '#1E2D45'}
                fillOpacity={entry.minutes > 0 ? 0.85 : 1} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
