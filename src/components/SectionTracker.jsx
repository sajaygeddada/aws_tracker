import { CheckCircle2, Circle } from 'lucide-react'
import toast from 'react-hot-toast'
import { SECTIONS, PHASES } from '../data.js'

export default function SectionTracker({ completedSections, onToggle }) {
  const handleToggle = async (code) => {
    try {
      await onToggle(code)
    } catch (e) {
      toast.error(e.message)
    }
  }

  const doneCount = completedSections.length
  const pct = Math.round((doneCount / 33) * 100)

  return (
    <div className="space-y-8">
      {/* Mini progress */}
      <div className="rounded-2xl border border-border p-5 glow-border"
        style={{ background: 'linear-gradient(135deg, #0D1424, #111827)' }}>
        <div className="flex items-center justify-between mb-3">
          <span className="font-display text-[10px] tracking-widest text-muted">COURSE COMPLETION</span>
          <span className="font-display text-sm text-accent">{doneCount} / 33 sections</span>
        </div>
        <div className="progress-track mb-2">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="flex justify-between text-[10px] text-muted font-display">
          <span>0%</span>
          <span className="text-accent font-bold">{pct}%</span>
          <span>100%</span>
        </div>
      </div>

      {/* Phase groups */}
      {PHASES.map(phase => {
        const phaseSections = SECTIONS.filter(s => s.phase === phase.id)
        const phaseDone = phaseSections.filter(s => completedSections.includes(s.code)).length
        const phaseTotal = phaseSections.length

        return (
          <div key={phase.id}>
            {/* Phase header */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2 h-2 rounded-full" style={{ background: phase.color }} />
              <span className="font-display text-xs tracking-widest" style={{ color: phase.color }}>
                {phase.label.toUpperCase()} — {phase.title.toUpperCase()}
              </span>
              <span className="font-display text-[10px] text-muted ml-auto">
                {phaseDone}/{phaseTotal}
              </span>
            </div>

            {/* Sections grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {phaseSections.map(s => {
                const done = completedSections.includes(s.code)
                return (
                  <button key={s.id} onClick={() => handleToggle(s.code)}
                    className={`section-pill text-left transition-all duration-200 ${done ? 'section-done' : 'section-pending'}`}>
                    <div className="shrink-0">
                      {done
                        ? <CheckCircle2 size={18} className="text-success" />
                        : <Circle size={18} className="text-muted" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className={`text-xs font-display tracking-wide leading-snug ${done ? 'line-through text-muted' : 'text-slate-200'}`}>
                        <span style={{ color: done ? undefined : phase.color }} className="mr-1">{s.code}</span>
                        {s.title}
                      </div>
                      <div className="text-[10px] text-muted mt-0.5">{s.duration}</div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}
