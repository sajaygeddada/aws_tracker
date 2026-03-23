import { useState } from 'react'
import { Toaster } from 'react-hot-toast'
import { FilePlus, List, CheckSquare, Mail, BarChart2, RefreshCw } from 'lucide-react'

import Header         from './components/Header.jsx'
import StatsGrid      from './components/StatsGrid.jsx'
import LogForm        from './components/LogForm.jsx'
import LogHistory     from './components/LogHistory.jsx'
import SectionTracker from './components/SectionTracker.jsx'
import UpdateGenerator from './components/UpdateGenerator.jsx'
import WeeklyChart    from './components/WeeklyChart.jsx'

import { useTracker } from './hooks/useTracker.js'

const TABS = [
  { id: 'log',      label: 'Log Session',  icon: FilePlus    },
  { id: 'history',  label: 'History',      icon: List        },
  { id: 'sections', label: 'Sections',     icon: CheckSquare },
  { id: 'update',   label: 'Get Update',   icon: Mail        },
  { id: 'chart',    label: 'Analytics',    icon: BarChart2   },
]

export default function App() {
  const [tab, setTab] = useState('log')
  const {
    logs, loading, error,
    completedSections, toggleSection,
    addLog, deleteLog, fetchAll,
    stats,
  } = useTracker()

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-void">
      <div className="text-center space-y-4">
        <div className="w-12 h-12 rounded-full border-2 border-accent border-t-transparent animate-spin mx-auto" />
        <p className="font-display text-xs tracking-widest text-muted">CONNECTING TO DATABASE...</p>
      </div>
    </div>
  )

  if (error) return (
    <div className="min-h-screen flex items-center justify-center bg-void p-6">
      <div className="max-w-md text-center space-y-4 rounded-2xl border border-danger/30 p-8"
        style={{ background: '#0D1424' }}>
        <div className="text-3xl">⚠️</div>
        <h2 className="font-display text-sm tracking-widest text-danger">DATABASE CONNECTION ERROR</h2>
        <p className="text-sm text-muted">{error}</p>
        <p className="text-xs text-muted">
          Make sure you've set <code className="text-accent bg-void px-1.5 py-0.5 rounded">VITE_SUPABASE_URL</code> and{' '}
          <code className="text-accent bg-void px-1.5 py-0.5 rounded">VITE_SUPABASE_ANON_KEY</code> in your <code className="text-gold">.env</code> file.
          See <strong className="text-white">README.md</strong> for setup.
        </p>
        <button onClick={fetchAll} className="cyber-btn-ghost flex items-center gap-2 mx-auto">
          <RefreshCw size={12} /> RETRY
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-void bg-grid-pattern bg-grid">
      {/* Atmosphere effects */}
      <div className="noise-overlay" />
      <div className="scanline" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] opacity-[0.04] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, #00D4FF 0%, transparent 70%)' }} />

      <Header stats={stats} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6 relative z-10">

        {/* Stats */}
        <StatsGrid stats={stats} />

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {TABS.map(t => {
            const Icon = t.icon
            return (
              <button key={t.id} onClick={() => setTab(t.id)}
                className={`tab-btn flex items-center gap-2 shrink-0 ${tab === t.id ? 'tab-active' : 'tab-inactive'}`}>
                <Icon size={13} />
                {t.label}
              </button>
            )
          })}
          <button onClick={fetchAll} title="Refresh data"
            className="tab-btn tab-inactive ml-auto flex items-center gap-1.5 shrink-0">
            <RefreshCw size={13} />
            Refresh
          </button>
        </div>

        {/* Tab content */}
        <div className="animate-fade-in">
          {tab === 'log'      && <LogForm onAdd={addLog} />}
          {tab === 'history'  && (
            <div className="rounded-2xl border border-border p-6 glow-border"
              style={{ background: 'linear-gradient(135deg, #0D1424, #111827)' }}>
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent animate-pulse-slow" />
                  <h2 className="font-display text-sm tracking-widest text-accent uppercase">Study Log History</h2>
                </div>
                <span className="font-display text-[10px] text-muted">{logs.length} entries</span>
              </div>
              <LogHistory logs={logs} onDelete={deleteLog} />
            </div>
          )}
          {tab === 'sections' && <SectionTracker completedSections={completedSections} onToggle={toggleSection} />}
          {tab === 'update'   && <UpdateGenerator logs={logs} stats={stats} />}
          {tab === 'chart'    && <WeeklyChart logs={logs} />}
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16 py-6 text-center relative z-10"
        style={{ background: 'rgba(8,12,20,0.6)' }}>
        <p className="font-display text-[10px] tracking-widest text-muted">
          AWS_LOGGER · BUILT FOR GEDDADA, BALASAJAY · TARGET: SAA-C03 CERTIFICATION
        </p>
      </footer>

      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: '#0D1424', border: '1px solid #1E2D45', color: '#E2E8F0', fontFamily: 'DM Sans', fontSize: '13px' },
          success: { iconTheme: { primary: '#10B981', secondary: '#0D1424' } },
          error:   { iconTheme: { primary: '#EF4444', secondary: '#0D1424' } },
        }}
      />
    </div>
  )
}
