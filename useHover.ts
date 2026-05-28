import FadeIn from './FadeIn'
import SectionLabel from './SectionLabel'
import SectionTitle from './SectionTitle'
import CtaButton from './CtaButton'
import { blackDesk } from '../assets/images'

const features = [
  { icon: '🎯', title: 'Kill Distractions Permanently', sub: 'Not willpower hacks — a complete rewiring of your attention' },
  { icon: '🧠', title: 'Build Unbreakable Discipline', sub: "The system that works when motivation doesn't show up" },
  { icon: '💪', title: 'Fix Your Body, Fix Your Life', sub: 'Physical transformation unlocks mental transformation' },
  { icon: '👑', title: 'Return Unrecognized', sub: 'Come back so changed, people struggle to place you' },
]

export default function BookFeature() {
  return (
    <section style={{ padding: '100px 24px', maxWidth: 1000, margin: '0 auto' }}>
      <div className="grid gap-20 items-center" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <FadeIn>
          <div
            className="rounded-[20px] overflow-hidden"
            style={{
              border: '1px solid rgba(26,92,255,0.2)',
              boxShadow: '0 24px 80px rgba(0,0,0,0.5), 0 0 60px rgba(26,92,255,0.12)',
            }}
          >
            <img src={blackDesk} alt="Unrecognized book on desk" className="w-full block" />
          </div>
        </FadeIn>

        <FadeIn delay={150}>
          <SectionLabel>What's Inside</SectionLabel>
          <SectionTitle style={{ textAlign: 'left' }}>
            The Silent<br />Transformation<br />System
          </SectionTitle>
          <p className="font-dm mb-8 leading-relaxed" style={{ fontSize: 16, color: '#888', lineHeight: 1.75 }}>
            This isn't a motivational book. It's a step-by-step operating system for men who are serious about rebuilding from the ground up — quietly, privately, and permanently.
          </p>

          <div className="mb-9">
            {features.map((f, i) => (
              <div
                key={i}
                className="flex items-center gap-3 py-3.5"
                style={{ borderBottom: i < features.length - 1 ? '1px solid rgba(255,255,255,0.08)' : 'none' }}
              >
                <div
                  className="flex-shrink-0 flex items-center justify-center rounded-[10px] text-base"
                  style={{ width: 36, height: 36, background: 'rgba(26,92,255,0.12)', border: '1px solid rgba(26,92,255,0.25)' }}
                >
                  {f.icon}
                </div>
                <div>
                  <div className="font-dm font-medium text-sm" style={{ fontSize: 15, color: '#e2e2e2' }}>{f.title}</div>
                  <div className="font-dm text-xs mt-0.5" style={{ color: '#888' }}>{f.sub}</div>
                </div>
              </div>
            ))}
          </div>

          <CtaButton label="Get The Book For $19" />
        </FadeIn>
      </div>
    </section>
  )
}
