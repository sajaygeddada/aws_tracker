import { Cloud, Zap } from 'lucide-react'

export default function Header({ stats }) {
  const pct = stats.progressPct

  return (
    <header className="sticky top-0 z-40 border-b border-border backdrop-blur-xl"
      style={{ background: 'rgba(8,12,20,0.85)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">

          {/* Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-accent/10 border border-accent/30 flex items-center justify-center">
              <Cloud size={16} className="text-accent" />
            </div>
            <div>
              <div className="font-display text-sm text-white leading-none">AWS<span className="text-accent">_LOGGER</span></div>
              <div className="text-[10px] text-muted font-body leading-none mt-0.5">Balasajay · SAA-C03</div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="flex-1 max-w-sm hidden sm:block">
            <div className="flex justify-between text-[10px] text-muted mb-1 font-display">
              <span>PROGRESS</span>
              <span className="text-accent">{pct}% · {stats.sectionsCount}/33</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>
          </div>

          {/* Right stats */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="hidden md:flex items-center gap-1 text-xs font-display">
              <Zap size={12} className="text-gold" />
              <span className="text-gold">{stats.streak}</span>
              <span className="text-muted ml-0.5">DAY STREAK</span>
            </div>
            <div className="text-xs font-display text-muted">
              <span className="text-white">{stats.totalHours}</span>h STUDIED
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
