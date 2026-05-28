import FadeIn from './FadeIn'
import SectionLabel from './SectionLabel'
import SectionTitle from './SectionTitle'
import { useHover } from '../hooks/useHover'

const cards = [
  { emoji: '🎓', title: 'Students', desc: "Distracted, overwhelmed, comparing yourself to others. You know you're smart — but your results don't show it yet. This changes that." },
  { emoji: '💼', title: 'Professionals', desc: "Working hard but not moving forward. Watching less capable people get promoted. You need a system, not just effort. This is that system." },
  { emoji: '🚀', title: 'Entrepreneurs', desc: "Started something but stuck. Tired, distracted, doubting yourself. This book rebuilds the mental framework that makes businesses actually grow." },
]

function WhoCard({ emoji, title, desc }: { emoji: string; title: string; desc: string }) {
  const { hovered, onMouseEnter, onMouseLeave } = useHover()
  return (
    <div
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className="relative overflow-hidden text-left rounded-[20px] p-9 transition-all duration-300"
      style={{
        background: '#0c0c12',
        border: `1px solid ${hovered ? 'rgba(26,92,255,0.4)' : 'rgba(255,255,255,0.08)'}`,
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
      }}
    >
      <span className="block text-4xl mb-4">{emoji}</span>
      <div className="font-bebas text-2xl tracking-wide text-white mb-2">{title}</div>
      <p className="font-dm text-sm leading-relaxed" style={{ color: '#888' }}>{desc}</p>
    </div>
  )
}

export default function WhoSection() {
  return (
    <section className="text-center" style={{ padding: '100px 24px', background: '#060609' }}>
      <FadeIn><SectionLabel>This Book Is For You If...</SectionLabel></FadeIn>
      <FadeIn delay={100}><SectionTitle>Not Where You're<br />Supposed To Be?</SectionTitle></FadeIn>
      <FadeIn delay={200}>
        <p className="font-dm mx-auto mb-14 leading-relaxed" style={{ fontSize: 17, color: '#888', maxWidth: 560, lineHeight: 1.7 }}>
          Whether you're stuck in a job, struggling in business, or falling behind in your studies — this book was written for your exact situation.
        </p>
      </FadeIn>
      <div className="grid gap-5 mx-auto" style={{ gridTemplateColumns: 'repeat(3,1fr)', maxWidth: 900 }}>
        {cards.map((c, i) => (
          <FadeIn key={i} delay={i * 100}><WhoCard {...c} /></FadeIn>
        ))}
      </div>
    </section>
  )
}
