function highlight(text, query) {
  if (!query || !text) return text
  const idx = text.toLowerCase().indexOf(query)
  if (idx === -1) return text
  return (
    <>
      {text.slice(0, idx)}
      <mark className="bg-[#fff0c0] text-inherit rounded-sm">{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  )
}

const bundleTag = {
  'mce-operator-bundle': { label: 'MCE', bg: '#e9f0fb', color: '#1f75cb' },
  'acm-operator-bundle': { label: 'ACM', bg: '#f4f0ff', color: '#6b4fbb' },
  'gatekeeper-operator-bundle': { label: 'GK', bg: '#fdd4cd', color: '#dd2b0e' },
  'volsync-operator-bundle': { label: 'VS', bg: '#ecf4ee', color: '#108548' },
  'submariner-operator-bundle': { label: 'SUB', bg: '#fdf1dd', color: '#c17d10' },
  'globalhub-operator-bundle': { label: 'GH', bg: '#f4f5f7', color: '#89888d' },
}

function getRepoLabel(repo) {
  if (!repo) return null
  try {
    const parts = new URL(repo).pathname.split('/').filter(Boolean)
    return parts[1] || repo
  } catch { return repo }
}

export default function ComponentRow({ comp, last, searchQuery }) {
  const t = comp.bundle ? (bundleTag[comp.bundle] || { label: comp.bundle, bg: '#f4f5f7', color: '#89888d' }) : null
  const repoLabel = getRepoLabel(comp.repo)

  return (
    <div className={`grid grid-cols-[1fr_1fr_auto] gap-4 px-4 py-2.5 items-center hover:bg-[#fafafa] transition-colors ${!last ? 'border-b border-[#dcdcde]/50' : ''}`}>
      {/* Name + repo */}
      <div className="min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          {comp.repo ? (
            <a
              href={comp.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-[#1f75cb] hover:underline font-mono truncate"
            >
              {highlight(comp.name, searchQuery)}
            </a>
          ) : (
            <span className="text-[13px] text-[#1f1e24] font-mono truncate">
              {highlight(comp.name, searchQuery)}
            </span>
          )}
          {comp.repo && (
            <svg className="w-3 h-3 text-[#89888d] shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
              <polyline points="15 3 21 3 21 9"/>
              <line x1="10" y1="14" x2="21" y2="3"/>
            </svg>
          )}
        </div>
        {repoLabel && (
          <span className="text-[11px] text-[#89888d] font-mono truncate block">
            {repoLabel}
          </span>
        )}
      </div>

      {/* Konflux */}
      <div className="min-w-0">
        <span className="text-[12px] text-[#89888d] font-mono truncate block">
          {comp.konflux ? highlight(comp.konflux, searchQuery) : '—'}
        </span>
      </div>

      {/* Bundle */}
      <div>
        {t ? (
          <span
            className="text-[10px] font-medium px-1.5 py-0.5 rounded whitespace-nowrap"
            style={{ background: t.bg, color: t.color }}
          >
            {t.label}
          </span>
        ) : (
          <span className="text-[11px] text-[#89888d]">—</span>
        )}
      </div>
    </div>
  )
}
