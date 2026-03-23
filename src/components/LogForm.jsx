import { useState } from 'react'
import { Send, RotateCcw } from 'lucide-react'
import toast from 'react-hot-toast'
import { SECTIONS, STUDY_TYPES } from '../data.js'

const empty = { date: new Date().toISOString().split('T')[0], section: '', minutes: '', studyType: STUDY_TYPES[0], topics: '', labNotes: '', doubts: '' }

export default function LogForm({ onAdd }) {
  const [form, setForm]     = useState(empty)
  const [saving, setSaving] = useState(false)

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.section || !form.minutes || !form.topics) {
      toast.error('Please fill Section, Time Spent, and Topics.')
      return
    }
    setSaving(true)
    try {
      await onAdd(form)
      setForm(empty)
      toast.success('Session logged! 🚀')
    } catch (err) {
      toast.error('Error saving: ' + err.message)
    } finally {
      setSaving(false)
    }
  }

  const Label = ({ children }) => (
    <label className="font-display text-[10px] tracking-widest text-muted block mb-1.5">{children}</label>
  )

  return (
    <div className="rounded-2xl border border-border p-6 glow-border"
      style={{ background: 'linear-gradient(135deg, #0D1424 0%, #111827 100%)' }}>

      <div className="flex items-center gap-2 mb-6">
        <div className="w-2 h-2 rounded-full bg-accent animate-pulse-slow" />
        <h2 className="font-display text-sm tracking-widest text-accent uppercase">Log Study Session</h2>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">

          <div>
            <Label>Date</Label>
            <input type="date" className="input-field" value={form.date}
              onChange={e => set('date', e.target.value)} />
          </div>

          <div>
            <Label>Section</Label>
            <select className="input-field" value={form.section} onChange={e => set('section', e.target.value)}>
              <option value="">-- Pick a section --</option>
              {SECTIONS.map(s => (
                <option key={s.id} value={`${s.code} – ${s.title}`}>{s.code}: {s.title}</option>
              ))}
            </select>
          </div>

          <div>
            <Label>Time Spent (minutes)</Label>
            <input type="number" min="1" placeholder="e.g. 60" className="input-field"
              value={form.minutes} onChange={e => set('minutes', e.target.value)} />
          </div>

          <div>
            <Label>Study Type</Label>
            <select className="input-field" value={form.studyType} onChange={e => set('studyType', e.target.value)}>
              {STUDY_TYPES.map(t => <option key={t}>{t}</option>)}
            </select>
          </div>

          <div className="sm:col-span-2">
            <Label>Topics Covered</Label>
            <input type="text" placeholder="e.g. IAM users, roles, policies, MFA setup" className="input-field"
              value={form.topics} onChange={e => set('topics', e.target.value)} />
          </div>

          <div className="sm:col-span-2">
            <Label>Hands-On / Lab Summary</Label>
            <textarea rows={3} placeholder="e.g. Created IAM user, attached S3 read policy, tested CLI access" className="input-field resize-none"
              value={form.labNotes} onChange={e => set('labNotes', e.target.value)} />
          </div>

          <div className="sm:col-span-2">
            <Label>Doubts / Blockers (optional)</Label>
            <textarea rows={2} placeholder="Anything unclear? Leave blank if none." className="input-field resize-none"
              value={form.doubts} onChange={e => set('doubts', e.target.value)} />
          </div>
        </div>

        <div className="flex gap-3">
          <button type="submit" disabled={saving}
            className="cyber-btn-primary flex items-center gap-2 disabled:opacity-50">
            <Send size={12} />
            {saving ? 'SAVING...' : 'LOG SESSION'}
          </button>
          <button type="button" onClick={() => setForm(empty)}
            className="cyber-btn-ghost flex items-center gap-2">
            <RotateCcw size={12} />
            CLEAR
          </button>
        </div>
      </form>
    </div>
  )
}
