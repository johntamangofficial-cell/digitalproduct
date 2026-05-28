import FadeIn from './FadeIn'
import SectionLabel from './SectionLabel'
import CtaButton from './CtaButton'
import { blackDesk } from '../assets/images'

export default function FinalBanner() {
  return (
    <section
      className="text-center relative overflow-hidden"
      style={{
        padding: '120px 24px',
        background: 'linear-gradient(135deg, #0d0d14 0%, #050508 50%, #0a0a14 100%)',
        borderTop: '1px solid rgba(26,92,255,0.2)',
      }}
    >
      {/* Background text watermark */}
      <div
        className="absolute pointer-events-none font-bebas select-none whitespace-nowrap"
        style={{
          fontSize: 200,
          color: 'rgba(26,92,255,0.03)',
          top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          letterSpacing: 20,
        }}
      >
        UNRECOGNIZED
      </div>

      <div className="relative z-10 mx-auto" style={{ maxWidth: 660 }}>
        <FadeIn><SectionLabel>The Moment Is Now</SectionLabel></FadeIn>

        <FadeIn delay={100}>
          <h2
            className="font-bebas text-white"
            style={{ fontSize: 'clamp(52px,9vw,100px)', lineHeight: 0.9, marginBottom: 24 }}
          >
            SILENCE TODAY.<br />
            <span style={{ color: '#3d7bff' }}>DOMINATE<br />TOMORROW.</span>
          </h2>
        </FadeIn>

        <FadeIn delay={200}>
          <p className="font-dm mx-auto mb-10 leading-relaxed" style={{ fontSize: 18, color: '#888', maxWidth: 500, lineHeight: 1.7 }}>
            Every day you wait is another day someone else is doing the work in silence — and you're still wondering why nothing is changing.{' '}
            <strong style={{ color: '#e2e2e2' }}>Make the decision.</strong>
          </p>
        </FadeIn>

        <FadeIn delay={300}>
          <CtaButton label="Start My Transformation — $19" />
          <p className="font-dm mt-4" style={{ fontSize: 13, color: '#555' }}>
            Join 1,200+ people who already made the choice
          </p>
        </FadeIn>

        <FadeIn delay={400}>
          <div
            className="mx-auto mt-12 rounded-2xl overflow-hidden"
            style={{
              maxWidth: 300,
              boxShadow: '0 24px 80px rgba(0,0,0,0.6)',
              border: '1px solid rgba(26,92,255,0.2)',
            }}
          >
            <img src={blackDesk} alt="Unrecognized book" className="w-full block" />
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
