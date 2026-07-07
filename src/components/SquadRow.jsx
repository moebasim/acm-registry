import ComponentRow from './ComponentRow'

const bundleTag = {
  'mce-operator-bundle': { label: 'MCE', bg: '#e9f0fb', color: '#1f75cb' },
  'acm-operator-bundle': { label: 'ACM', bg: '#f4f0ff', color: '#6b4fbb' },
  'gatekeeper-operator-bundle': { label: 'GK', bg: '#fdd4cd', color: '#dd2b0e' },
  'volsync-operator-bundle': { label: 'VS', bg: '#ecf4ee', color: '#108548' },
  'submariner-operator-bundle': { label: 'SUB', bg: '#fdf1dd', color: '#c17d10' },
  'globalhub-operator-bundle': { label: 'GH', bg: '#f4f5f7', color: '#89888d' },
}

function BundleChip({ bundle }) {
  if (!bundle) return null
  const t = bundleTag[bundle] || { label: bundle.replace('-operator-bundle',''), bg: '#f4f5f7', color: '#89888d' }
  return (
    <span
      className="text-[10px] font-medium px-1.5 py-0.5 rounded"
      style={{ background: t.bg, color: t.color }}
    >
      {t.label}
    </span>
  )
}

export default function SquadRow({ squad, expanded, onToggle, searchQuery }) {
  // Group components by bundle
  const byBundle = {}
  squad.components.forEach(c => {
    const key = c.bundle || 'no bundle'
    if (!byBundle[key]) byBundle[key] = []
    byBundle[key].push(c)
  })

  // Unique bundles in this squad
  const bundles = [...new Set(squad.components.map(c => c.bundle).filter(Boolean))]

  return (
    <div className="bg-white border border-[#dcdcde] rounded overflow-hidden">
      {/* Header */}
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-[#fafafa] transition-colors group"
      >
        {/* Color dot */}
        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: squad.color }} />

        {/* Squad name */}
        <span className="text-sm font-medium text-[#1f1e24] flex-1 min-w-0">{squad.squad}</span>

        {/* Bundle chips */}
        <div className="flex items-center gap-1 shrink-0">
          {bundles.map(b => <BundleChip key={b} bundle={b} />)}
        </div>

        {/* Jira component */}
        <span className="text-[11px] text-[#89888d] shrink-0 hidden sm:block w-36 text-right truncate">
          {squad.jira}
        </span>

        {/* Count */}
        <span className="text-[11px] text-[#89888d] shrink-0 w-8 text-right">
          {squad.components.length}
        </span>

        {/* Chevron */}
        <svg
          className={`w-4 h-4 text-[#89888d] shrink-0 transition-transform ${expanded ? 'rotate-180' : ''}`}
          viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
        >
          <path d="m6 9 6 6 6-6"/>
        </svg>
      </button>

      {/* Body */}
      {expanded && (
        <div className="border-t border-[#dcdcde]">
          {/* Column header */}
          <div className="grid grid-cols-[1fr_1fr_auto] gap-4 px-4 py-2 bg-[#fafafa] border-b border-[#dcdcde]">
            <span className="text-[10px] font-semibold text-[#89888d] uppercase tracking-wider">Component</span>
            <span className="text-[10px] font-semibold text-[#89888d] uppercase tracking-wider">Konflux component</span>
            <span className="text-[10px] font-semibold text-[#89888d] uppercase tracking-wider">Bundle</span>
          </div>

          {Object.entries(byBundle).map(([bundle, comps]) => (
            <div key={bundle}>
              {Object.keys(byBundle).length > 1 && (
                <div className="px-4 py-1.5 bg-[#fafafa] border-b border-[#dcdcde]/50">
                  <span className="text-[10px] text-[#89888d]">{bundle}</span>
                </div>
              )}
              {comps.map((comp, i) => (
                <ComponentRow
                  key={comp.name}
                  comp={comp}
                  last={i === comps.length - 1 && bundle === Object.keys(byBundle).at(-1)}
                  searchQuery={searchQuery}
                />
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
