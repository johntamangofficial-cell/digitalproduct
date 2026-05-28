const items = [
  { num: '7', label: 'Chapters of\nRaw Truth' },
  { num: '1,200+', label: 'Readers\nTransformed' },
  { num: '100%', label: 'Actionable\nContent' },
  { num: '∞', label: 'Digital Access\nForever' },
]

export default function ProofStrip() {
  return (
    <div
      className="flex items-center justify-center flex-wrap gap-8 font-dm"
      style={{
        background: '#0c0c12',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        padding: '24px 60px',
      }}
    >
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-3">
          {i > 0 && <div style={{ width: 1, height: 40, background: 'rgba(255,255,255,0.1)' }} />}
          <div className="flex items-center gap-3">
            <span className="font-bebas text-3xl" style={{ color: '#3d7bff' }}>{item.num}</span>
            <span className="text-xs tracking-wider uppercase leading-snug" style={{ color: '#888' }}>
              {item.label.split('\n').map((l, j) => (
                <span key={j} className="block">{l}</span>
              ))}
            </span>
          </div>
        </div>
      ))}
    </div>
  )
}
