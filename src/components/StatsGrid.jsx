import { BookOpen, Clock, Calendar, Zap, TrendingUp } from 'lucide-react'

const cards = [
  { key: 'sectionsCount', label: 'SECTIONS DONE',  icon: BookOpen,    color: 'text-accent',   suffix: '/33',  accent: '#00D4FF' },
  { key: 'totalHours',    label: 'HOURS STUDIED',   icon: Clock,       color: 'text-gold',     suffix: 'h',    accent: '#F59E0B' },
  { key: 'uniqueDays',    label: 'DAYS LOGGED',      icon: Calendar,    color: 'text-success',  suffix: '',     accent: '#10B981' },
  { key: 'streak',        label: 'DAY STREAK 🔥',   icon: Zap,         color: 'text-purple-400', suffix: '',   accent: '#8B5CF6' },
]

export default function StatsGrid({ stats }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cards.map(c => {
        const Icon = c.icon
        const val = stats[c.key]
        return (
          <div key={c.key} className="stat-card group" style={{ '--accent-glow': c.accent }}>
            {/* corner decoration */}
            <div className="absolute top-0 right-0 w-16 h-16 opacity-5 rounded-bl-full"
              style={{ background: c.accent }} />
            <div className="flex items-start justify-between mb-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: c.accent + '15', border: `1px solid ${c.accent}30` }}>
                <Icon size={16} style={{ color: c.accent }} />
              </div>
            </div>
            <div className={`font-display text-3xl font-bold ${c.color} leading-none mb-1`}>
              {val}{c.suffix}
            </div>
            <div className="font-display text-[10px] tracking-widest text-muted">{c.label}</div>

            {/* bottom glow line */}
            <div className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: `linear-gradient(90deg, transparent, ${c.accent}66, transparent)` }} />
          </div>
        )
      })}
    </div>
  )
}
