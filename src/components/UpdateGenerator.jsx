import { useState } from 'react'
import { Copy, Check, Zap } from 'lucide-react'
import toast from 'react-hot-toast'
import { format, parseISO } from 'date-fns'

export default function UpdateGenerator({ logs, stats }) {
  const [updateType, setUpdateType] = useState('Wednesday Mid-week Update')
  const [week, setWeek]             = useState('')
  const [nextPlan, setNextPlan]     = useState('')
  const [output, setOutput]         = useState('')
  const [copied, setCopied]         = useState(false)

  const generate = () => {
    const recent = logs.slice(0, 6)
    const sections  = [...new Set(recent.map(l => l.section))].join('\n   • ') || '[none logged yet]'
    const topics    = recent.map(l => l.topics).filter(Boolean).join('\n   • ')  || '[none logged yet]'
    const labs      = recent.map(l => l.lab_notes).filter(Boolean).join('\n   • ') || 'None this period'
    const doubts    = recent.map(l => l.doubts).filter(Boolean).join('\n   • ')    || 'None — all clear!'
    const totalMins = recent.reduce((s, l) => s + (l.minutes || 0), 0)
    const today     = format(new Date(), 'dd MMM yyyy')

    const msg = `Hi Mohan / Chennaiah,

Sharing my ${updateType} — Week ${week || '?'} of AWS Training.
Date: ${today}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📚  SECTIONS COVERED
   • ${sections}

📌  KEY TOPICS LEARNED
   • ${topics}

🔧  HANDS-ON / LAB WORK
   • ${labs}

⏱   TIME INVESTED THIS PERIOD
   ${totalMins} minutes of focused study

📊  OVERALL COURSE PROGRESS
   ${stats.sectionsCount} of 33 sections completed (${stats.progressPct}%)
   Total study hours to date: ${stats.totalHours}h

❓  DOUBTS / BLOCKERS
   • ${doubts}

📅  PLAN FOR NEXT PERIOD
   ${nextPlan || '[to be confirmed]'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

I will continue following the structured 10-week plan and send the next update on schedule.

Thank you,
Geddada, Balasajay
IT Team | New York Life`

    setOutput(msg)
  }

  const copy = () => {
    if (!output) return
    navigator.clipboard.writeText(output)
      .then(() => {
        setCopied(true)
        toast.success('Copied! Paste into Teams or Email.')
        setTimeout(() => setCopied(false), 2500)
      })
      .catch(() => toast.error('Copy failed — please select and copy manually.'))
  }

  const Label = ({ children }) => (
    <label className="font-display text-[10px] tracking-widest text-muted block mb-1.5">{children}</label>
  )

  return (
    <div className="space-y-5">
      {/* Controls */}
      <div className="rounded-2xl border border-border p-6 glow-border"
        style={{ background: 'linear-gradient(135deg, #0D1424, #111827)' }}>
        <div className="flex items-center gap-2 mb-5">
          <div className="w-2 h-2 rounded-full bg-gold animate-pulse-slow" />
          <h2 className="font-display text-sm tracking-widest text-gold uppercase">Generate Manager Update</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <Label>Update Type</Label>
            <select className="input-field" value={updateType} onChange={e => setUpdateType(e.target.value)}>
              <option>Wednesday Mid-week Update</option>
              <option>Friday End-of-week Summary</option>
            </select>
          </div>
          <div>
            <Label>Week Number</Label>
            <input type="number" min="1" max="10" placeholder="e.g. 1"
              className="input-field" value={week} onChange={e => setWeek(e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <Label>Plan for Next Period</Label>
            <input type="text" placeholder="e.g. S5 – EC2 Fundamentals"
              className="input-field" value={nextPlan} onChange={e => setNextPlan(e.target.value)} />
          </div>
        </div>

        <button onClick={generate} className="cyber-btn-primary flex items-center gap-2">
          <Zap size={12} />
          GENERATE MESSAGE
        </button>
      </div>

      {/* Output */}
      {output && (
        <div className="rounded-2xl border border-gold/30 overflow-hidden animate-slide-up"
          style={{ background: 'linear-gradient(135deg, #0D1424, #111827)' }}>
          <div className="flex items-center justify-between px-5 py-3 border-b border-gold/20"
            style={{ background: '#F59E0B08' }}>
            <span className="font-display text-[10px] tracking-widest text-gold">GENERATED MESSAGE</span>
            <button onClick={copy}
              className="flex items-center gap-1.5 text-[10px] font-display px-3 py-1.5 rounded-lg border transition-all duration-200"
              style={copied
                ? { borderColor: '#10B981', color: '#10B981', background: '#10B98110' }
                : { borderColor: '#F59E0B66', color: '#F59E0B', background: '#F59E0B0D' }}>
              {copied ? <Check size={11} /> : <Copy size={11} />}
              {copied ? 'COPIED!' : 'COPY'}
            </button>
          </div>
          <pre className="p-5 text-xs text-slate-300 font-body whitespace-pre-wrap leading-relaxed overflow-auto max-h-96">
            {output}
          </pre>
        </div>
      )}

      {!output && (
        <div className="text-center py-12 text-muted border border-dashed border-border rounded-2xl">
          <div className="text-3xl mb-2">📧</div>
          <p className="font-display text-xs tracking-widest">FILL THE FORM ABOVE AND HIT GENERATE</p>
        </div>
      )}
    </div>
  )
}
