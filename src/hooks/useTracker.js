import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../supabase.js'

export function useTracker() {
  const [logs, setLogs]                 = useState([])
  const [completedSections, setCompleted] = useState([])
  const [loading, setLoading]           = useState(true)
  const [error, setError]               = useState(null)

  // ── fetch all data ───────────────────────────────────────────────────
  const fetchAll = useCallback(async () => {
    try {
      const [{ data: logsData, error: le }, { data: secData, error: se }] = await Promise.all([
        supabase.from('study_logs').select('*').order('logged_at', { ascending: false }),
        supabase.from('completed_sections').select('section_code'),
      ])
      if (le) throw le
      if (se) throw se
      setLogs(logsData ?? [])
      setCompleted((secData ?? []).map(r => r.section_code))
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchAll() }, [fetchAll])

  // ── add log ──────────────────────────────────────────────────────────
  const addLog = async (form) => {
    const { data, error } = await supabase
      .from('study_logs')
      .insert([{
        log_date:   form.date,
        section:    form.section,
        minutes:    parseInt(form.minutes),
        study_type: form.studyType,
        topics:     form.topics,
        lab_notes:  form.labNotes,
        doubts:     form.doubts,
      }])
      .select()
      .single()
    if (error) throw error
    setLogs(prev => [data, ...prev])
    return data
  }

  // ── delete log ───────────────────────────────────────────────────────
  const deleteLog = async (id) => {
    const { error } = await supabase.from('study_logs').delete().eq('id', id)
    if (error) throw error
    setLogs(prev => prev.filter(l => l.id !== id))
  }

  // ── toggle section complete ──────────────────────────────────────────
  const toggleSection = async (code) => {
    if (completedSections.includes(code)) {
      const { error } = await supabase.from('completed_sections').delete().eq('section_code', code)
      if (error) throw error
      setCompleted(prev => prev.filter(c => c !== code))
    } else {
      const { error } = await supabase.from('completed_sections').insert([{ section_code: code }])
      if (error) throw error
      setCompleted(prev => [...prev, code])
    }
  }

  // ── derived stats ────────────────────────────────────────────────────
  const totalMinutes   = logs.reduce((s, l) => s + (l.minutes || 0), 0)
  const totalHours     = (totalMinutes / 60).toFixed(1)
  const uniqueDays     = new Set(logs.map(l => l.log_date)).size
  const sectionsCount  = completedSections.length
  const progressPct    = Math.round((sectionsCount / 33) * 100)

  // streak calculation
  const streak = (() => {
    const days = [...new Set(logs.map(l => l.log_date))].sort().reverse()
    if (!days.length) return 0
    let count = 0
    let cur   = new Date(); cur.setHours(0,0,0,0)
    for (const d of days) {
      const ld = new Date(d); ld.setHours(0,0,0,0)
      const diff = Math.round((cur - ld) / 86400000)
      if (diff === 0 || diff === 1) { count++; cur = ld }
      else break
    }
    return count
  })()

  // weekly breakdown for chart
  const weeklyData = Array.from({ length: 10 }, (_, i) => {
    const wk = i + 1
    const mins = logs.filter(l => {
      // rough: check section name contains week prefix (best effort without join)
      return l.section && l.section.toLowerCase().includes(`week ${wk}`)
    }).reduce((s, l) => s + l.minutes, 0)
    return { week: `Wk${wk}`, minutes: mins }
  })

  return {
    logs, loading, error,
    completedSections, toggleSection,
    addLog, deleteLog, fetchAll,
    stats: { totalHours, uniqueDays, sectionsCount, progressPct, streak },
    weeklyData,
  }
}
