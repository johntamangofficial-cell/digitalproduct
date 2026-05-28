import FadeIn from './FadeIn'
import SectionLabel from './SectionLabel'

const points = [
  { title: "You start, but don't finish", desc: "Goals feel exciting for 3 days then die. You've tried and tried. Nothing sticks." },
  { title: "You're always distracted", desc: "Phone, social media, other people's opinions. Your focus gets stolen every single day." },
  { title: "You feel stuck and behind", desc: "Watching others level up while you stay in the same place. It's frustrating and exhausting." },
  { title: "You lack real discipline", desc: "Not laziness — your brain was hijacked by a world designed to keep you weak. This fixes it." },
]

export default function PainSection() {
  return (
    <section
      className="text-center"
      style={{
        padding: '80px 24px',
        background: '#0c0c12',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <div className="mx-auto" style={{ maxWidth: 700 }}>
        <FadeIn><SectionLabel>Does This Sound Like You?</SectionLabel></FadeIn>
        <FadeIn delay={100}>
          <blockquote
            className="font-playfair italic leading-snug mb-6 relative"
            style={{ fontSize: 'clamp(22px,3vw,34px)', color: '#e2e2e2', padding: '0 20px' }}
          >
            <span
              className="absolute font-playfair"
              style={{ top: -20, left: 0, fontSize: 80, color: 'rgba(26,92,255,0.2)', lineHeight: 1 }}
            >"</span>
            "I know I'm capable of more — I just don't know what's stopping me."
          </blockquote>
          <p className="font-dm tracking-widest uppercase text-xs" style={{ color: '#888' }}>
            — Every person before they read this book
          </p>
        </FadeIn>

        <div className="grid gap-4 mt-14 text-left" style={{ gridTemplateColumns: '1fr 1fr' }}>
          {points.map((p, i) => (
            <FadeIn key={i} delay={i * 80}>
              <div
                className="flex items-start gap-3 rounded-2xl p-5"
                style={{ background: '#111119', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <div
                  className="flex-shrink-0 flex items-center justify-center rounded-full text-xs"
                  style={{ width: 24, height: 24, background: 'rgba(26,92,255,0.15)', border: '1px solid rgba(26,92,255,0.4)', color: '#3d7bff' }}
                >✓</div>
                <div className="font-dm text-sm leading-relaxed" style={{ color: '#888' }}>
                  <strong className="block mb-0.5 text-sm font-bold" style={{ color: '#e2e2e2', fontSize: 15 }}>{p.title}</strong>
                  {p.desc}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
