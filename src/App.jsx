import { useState, useMemo } from 'react'
import { squads, allBundles } from './data'
import SquadRow from './components/SquadRow'
import Sidebar from './components/Sidebar'

export default function App() {
  const [search, setSearch] = useState('')
  const [activeBundle, setActiveBundle] = useState(null)
  const [expandedSquads, setExpandedSquads] = useState(new Set())

  const q = search.toLowerCase().trim()

  const filtered = useMemo(() => {
    return squads.map(squad => {
      const comps = squad.components.filter(c => {
        if (activeBundle && c.bundle !== activeBundle) return false
        if (!q) return true
        return (
          c.name.includes(q) ||
          squad.squad.toLowerCase().includes(q) ||
          (c.konflux && c.konflux.includes(q)) ||
          (squad.jira && squad.jira.toLowerCase().includes(q))
        )
      })
      return { ...squad, components: comps }
    }).filter(s => s.components.length > 0)
  }, [q, activeBundle])

  const totalComps = filtered.reduce((a, s) => a + s.components.length, 0)

  function toggleSquad(name) {
    setExpandedSquads(prev => {
      const next = new Set(prev)
      if (next.has(name)) next.delete(name)
      else next.add(name)
      return next
    })
  }

  function expandAll() {
    setExpandedSquads(new Set(filtered.map(s => s.squad)))
  }

  function collapseAll() {
    setExpandedSquads(new Set())
  }

  const isExpanded = (name) => expandedSquads.has(name) || !!q

  return (
    <div className="min-h-screen bg-[#fafafa]">
      <header className="bg-white border-b border-[#dcdcde] h-12 flex items-center px-4 gap-3 sticky top-0 z-20">
        <div className="flex items-center gap-2 mr-4">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect width="20" height="20" rx="4" fill="#e24329"/>
            <path d="M10 15.5L13.5 8.5H6.5L10 15.5Z" fill="white"/>
            <path d="M6.5 8.5L4 11L10 15.5L6.5 8.5Z" fill="#fc6d26"/>
            <path d="M13.5 8.5L16 11L10 15.5L13.5 8.5Z" fill="#fc6d26"/>
            <path d="M6.5 8.5L8 4.5L10 8.5H6.5Z" fill="white"/>
            <path d="M13.5 8.5L12 4.5L10 8.5H13.5Z" fill="white"/>
          </svg>
          <span className="text-sm font-semibold text-[#1f1e24]">ACM / MCE</span>
          <span className="text-[#dcdcde] select-none">/</span>
          <span className="text-sm text-[#89888d]">Component Registry</span>
        </div>

        <div className="flex-1 max-w-md relative">
          <svg className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#89888d] pointer-events-none" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Search components, squads, konflux IDs…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 h-8 text-sm border border-[#dcdcde] rounded bg-white focus:outline-none focus:border-[#1f75cb] focus:ring-1 focus:ring-[#1f75cb] placeholder-[#89888d]"
          />
        </div>

        <div className="ml-auto flex items-center gap-2 text-[11px] text-[#89888d] select-none">
          <span>{filtered.length} squads</span>
          <span className="text-[#dcdcde]">·</span>
          <span>{totalComps} components</span>
        </div>
      </header>

      <div className="flex">
        <Sidebar
          bundles={allBundles}
          activeBundle={activeBundle}
          setActiveBundle={setActiveBundle}
          squads={filtered}
        />

        <main className="flex-1 min-w-0 p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-1">
              {activeBundle && (
                <span className="inline-flex items-center gap-1 text-[11px] bg-[#e9f0fb] text-[#1f75cb] px-2 py-0.5 rounded border border-[#1f75cb]/20">
                  {activeBundle}
                  <button onClick={() => setActiveBundle(null)} className="ml-1 hover:text-[#dd2b0e] leading-none">×</button>
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 text-[11px]">
              <button onClick={expandAll} className="text-[#1f75cb] hover:underline cursor-pointer">Expand all</button>
              <span className="text-[#dcdcde]">·</span>
              <button onClick={collapseAll} className="text-[#1f75cb] hover:underline cursor-pointer">Collapse all</button>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="text-center py-16 text-[#89888d] text-sm">
              No components match your filters.
            </div>
          ) : (
            <div className="space-y-1">
              {filtered.map(squad => (
                <SquadRow
                  key={squad.squad}
                  squad={squad}
                  expanded={isExpanded(squad.squad)}
                  onToggle={() => toggleSquad(squad.squad)}
                  searchQuery={q}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
