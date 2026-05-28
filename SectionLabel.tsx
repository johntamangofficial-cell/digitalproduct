import FadeIn from './FadeIn'
import SectionLabel from './SectionLabel'
import SectionTitle from './SectionTitle'
import CtaButton from './CtaButton'
import { chapter1, chapter3 } from '../assets/images'

const lockedChapters = [
  { num: '04', title: 'Master Your Mind' },
  { num: '05', title: 'Work in Silence' },
  { num: '06', title: 'Build Your Identity' },
  { num: '07', title: 'The Return' },
]

export default function ChaptersSection() {
  return (
    <section
      className="text-center"
      style={{ padding: '80px 24px', background: '#0c0c12', borderTop: '1px solid rgba(255,255,255,0.08)' }}
    >
      <div className="mx-auto" style={{ maxWidth: 900 }}>
        <FadeIn><SectionLabel>A Peek Inside</SectionLabel></FadeIn>
        <FadeIn delay={100}><SectionTitle>7 Chapters.<br />One Complete Transformation.</SectionTitle></FadeIn>
        <FadeIn delay={150}>
          <p className="font-dm mx-auto mb-12 leading-relaxed" style={{ fontSize: 17, color: '#888', maxWidth: 560, lineHeight: 1.7 }}>
            Two chapters revealed. Five waiting for you inside.
          </p>
        </FadeIn>

        <div className="grid gap-6 mb-4" style={{ gridTemplateColumns: '1fr 1fr' }}>
          {[chapter1, chapter3].map((src, i) => (
            <FadeIn key={i} delay={i * 100}>
              <div
                className="rounded-2xl overflow-hidden"
                style={{ border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <img src={src} alt={`Chapter ${i === 0 ? 1 : 3}`} className="w-full block" />
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(4,1fr)', marginTop: 16 }}>
          {lockedChapters.map((ch, i) => (
            <FadeIn key={i} delay={i * 60}>
              <div
                className="relative text-center rounded-2xl py-5 px-4"
                style={{
                  background: '#111119',
                  border: '1px dashed rgba(255,255,255,0.1)',
                  opacity: 0.55,
                }}
              >
                <span className="absolute top-3 right-3 text-sm">🔒</span>
                <div className="font-bebas text-3xl mb-1.5" style={{ color: 'rgba(26,92,255,0.35)' }}>{ch.num}</div>
                <div className="font-dm text-xs font-semibold uppercase tracking-wide" style={{ color: '#888' }}>{ch.title}</div>
              </div>
            </FadeIn>
          ))}
        </div>

        <div className="mt-12">
          <CtaButton label="Unlock All 7 Chapters" />
        </div>
      </div>
    </section>
  )
}
