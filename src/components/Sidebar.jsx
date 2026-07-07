import { useState } from 'react'

const bundleShortName = (b) => b.replace('-operator-bundle', '').replace('-bundle', '')

const bundleColors = {
  'mce-operator-bundle': { dot: '#1f75cb', bg: '#e9f0fb', text: '#1f75cb' },
  'acm-operator-bundle': { dot: '#6b4fbb', bg: '#f4f0ff', text: '#6b4fbb' },
  'gatekeeper-operator-bundle': { dot: '#dd2b0e', bg: '#fdd4cd', text: '#dd2b0e' },
  'volsync-operator-bundle': { dot: '#108548', bg: '#ecf4ee', text: '#108548' },
  'submariner-operator-bundle': { dot: '#c17d10', bg: '#fdf1dd', text: '#c17d10' },
  'globalhub-operator-bundle': { dot: '#89888d', bg: '#f4f5f7', text: '#89888d' },
}

export default function Sidebar({ bundles, activeBundle, setActiveBundle, squads }) {
  const [showAllBundles, setShowAllBundles] = useState(false)
  
  const primaryBundles = ['mce-operator-bundle', 'acm-operator-bundle']
  const otherBundles = bundles.filter(b => !primaryBundles.includes(b))
  const visibleBundles = showAllBundles ? bundles : primaryBundles.filter(b => bundles.includes(b))
  return (
    <aside className="w-52 shrink-0 border-r border-[#dcdcde] bg-white min-h-[calc(100vh-48px)] sticky top-12 self-start">
      <div className="p-3">
        {/* Bundles */}
        <p className="text-[10px] font-semibold text-[#89888d] uppercase tracking-wider px-1 mb-1.5">Bundle</p>
        <div className="space-y-0.5 mb-4">
          <button
            onClick={() => setActiveBundle(null)}
            className={`w-full text-left px-2 py-1.5 rounded text-[13px] flex items-center gap-2 transition-colors ${
              !activeBundle
                ? 'bg-[#e9f0fb] text-[#1f75cb] font-medium'
                : 'text-[#1f1e24] hover:bg-[#f4f5f7]'
            }`}
          >
            <span className={`w-2 h-2 rounded-full shrink-0 ${!activeBundle ? 'bg-[#1f75cb]' : 'bg-[#dcdcde]'}`} />
            All bundles
          </button>
          {visibleBundles.map(b => {
            const col = bundleColors[b] || { dot: '#89888d', bg: '#f4f5f7', text: '#89888d' }
            const active = activeBundle === b
            return (
              <button
                key={b}
                onClick={() => setActiveBundle(active ? null : b)}
                className={`w-full text-left px-2 py-1.5 rounded text-[13px] flex items-center gap-2 transition-colors ${
                  active
                    ? 'font-medium'
                    : 'text-[#1f1e24] hover:bg-[#f4f5f7]'
                }`}
                style={active ? { background: col.bg, color: col.text } : {}}
              >
                <span className="w-2 h-2 rounded-full shrink-0" style={{ background: active ? col.dot : '#dcdcde' }} />
                {bundleShortName(b)}
              </button>
            )
          })}
          
          {otherBundles.length > 0 && (
            <button
              onClick={() => setShowAllBundles(!showAllBundles)}
              className="w-full text-left px-2 py-1.5 rounded text-[12px] text-[#1f75cb] hover:bg-[#f4f5f7] transition-colors font-medium"
            >
              {showAllBundles ? '↑ Hide others' : '↓ Show more'}
            </button>
          )}
        </div>

        {/* Squads list */}
        <p className="text-[10px] font-semibold text-[#89888d] uppercase tracking-wider px-1 mb-1.5">Squads</p>
        <div className="space-y-0.5">
          {squads.map(s => (
            <div key={s.squad} className="flex items-center gap-2 px-2 py-1">
              <span className="w-2 h-2 rounded-full shrink-0" style={{ background: s.color }} />
              <span className="text-[12px] text-[#1f1e24] truncate flex-1">{s.squad}</span>
              <span className="text-[11px] text-[#89888d] shrink-0">{s.components.length}</span>
            </div>
          ))}
        </div>
      </div>
    </aside>
  )
}
