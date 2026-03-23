import { Trash2, Clock, Beaker, AlertTriangle } from 'lucide-react'
import toast from 'react-hot-toast'
import { format, parseISO } from 'date-fns'

const TYPE_COLORS = {
  '📺 Video Lectures':   '#00D4FF',
  '🔧 Hands-On / Lab':  '#10B981',
  '📖 Notes & Revision': '#F59E0B',
  '🧪 Practice Quiz':    '#8B5CF6',
  '📋 Video + Hands-On': '#EC4899',
}

export default function LogHistory({ logs, onDelete }) {
  if (!logs.length) return (
    <div className="text-center py-20 text-muted">
      <div className="text-4xl mb-3">📭</div>
      <p className="font-display text-xs tracking-widest">NO SESSIONS LOGGED YET</p>
      <p className="text-sm mt-1">Start studying and log your first session!</p>
    </div>
  )

  const handleDelete = async (id) => {
    if (!confirm('Delete this log entry?')) return
    try {
      await onDelete(id)
      toast.success('Entry deleted')
    } catch (e) {
      toast.error(e.message)
    }
  }

  return (
    <div className="space-y-3">
      {logs.map(log => {
        const typeColor = TYPE_COLORS[log.study_type] || '#00D4FF'
        const dateStr = log.log_date ? format(parseISO(log.log_date), 'EEE, dd MMM yyyy') : '—'
        return (
          <div key={log.id} className="log-row group">
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="flex items-start gap-3 min-w-0">
                {/* accent line */}
                <div className="w-0.5 self-stretch rounded-full shrink-0 mt-0.5"
                  style={{ background: typeColor }} />
                <div className="min-w-0">
                  <div className="font-display text-xs tracking-wider text-white truncate">{log.section}</div>
                  <div className="text-[11px] text-muted mt-0.5">{dateStr}</div>
                </div>
              </div>
              <button onClick={() => handleDelete(log.id)}
                className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-lg hover:bg-danger/10 text-muted hover:text-danger">
                <Trash2 size={14} />
              </button>
            </div>

            <p className="text-sm text-slate-300 mb-3 ml-3">{log.topics}</p>

            <div className="flex flex-wrap gap-2 ml-3">
              <span className="flex items-center gap-1 text-[10px] font-display px-2 py-1 rounded-md border"
                style={{ borderColor: typeColor + '40', color: typeColor, background: typeColor + '0D' }}>
                {log.study_type}
              </span>
              <span className="flex items-center gap-1 text-[10px] font-display px-2 py-1 rounded-md border border-border text-muted">
                <Clock size={10} />
                {log.minutes} min
              </span>
              {log.lab_notes && (
                <span className="flex items-center gap-1 text-[10px] font-display px-2 py-1 rounded-md border border-success/30 text-success bg-success/5">
                  <Beaker size={10} />
                  Lab done
                </span>
              )}
              {log.doubts && (
                <span className="flex items-center gap-1 text-[10px] font-display px-2 py-1 rounded-md border border-amber-500/30 text-amber-400 bg-amber-500/5">
                  <AlertTriangle size={10} />
                  Has doubts
                </span>
              )}
            </div>

            {log.lab_notes && (
              <p className="text-[11px] text-muted mt-2 ml-3 border-t border-border/50 pt-2 italic">
                🔧 {log.lab_notes}
              </p>
            )}
            {log.doubts && (
              <p className="text-[11px] text-amber-400/70 mt-1 ml-3 italic">
                ❓ {log.doubts}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}
