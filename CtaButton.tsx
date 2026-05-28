import FadeIn from './FadeIn'
import SectionLabel from './SectionLabel'
import SectionTitle from './SectionTitle'
import CtaButton from './CtaButton'

const includes = [
  'All 7 Chapters of raw, actionable content',
  'The 4-pillar transformation system',
  'Dopamine & distraction reset framework',
  'Body, mindset & identity rebuilding guides',
  'Instant download — start reading in 60 seconds',
]

export default function PriceSection() {
  return (
    <section
      id="get-book"
      className="text-center relative overflow-hidden"
      style={{ padding: '100px 24px', background: '#060609' }}
    >
      {/* Watermark */}
      <div
        className="absolute pointer-events-none font-bebas select-none"
        style={{
          fontSize: 400,
          color: 'rgba(26,92,255,0.04)',
          top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          letterSpacing: -20,
          whiteSpace: 'nowrap',
        }}
      >
        $19
      </div>

      <FadeIn><SectionLabel>Simple. Affordable. Life-Changing.</SectionLabel></FadeIn>
      <FadeIn delay={100}><SectionTitle style={{ marginBottom: 48 }}>One Decision.<br />One Investment.</SectionTitle></FadeIn>

      <FadeIn delay={200}>
        <div
          className="inline-block relative z-10 w-full rounded-[28px]"
          style={{
            background: '#0c0c12',
            border: '1px solid rgba(26,92,255,0.3)',
            padding: '56px 64px',
            maxWidth: 520,
            boxShadow: '0 0 80px rgba(26,92,255,0.1)',
          }}
        >
          <div
            className="inline-block font-dm font-bold tracking-[2px] uppercase rounded-full mb-6"
            style={{ background: '#1a5cff', color: '#fff', fontSize: 11, padding: '4px 18px' }}
          >
            Most Life-Changing $19 You'll Spend
          </div>

          <div className="font-dm line-through mb-1" style={{ fontSize: 15, color: '#555' }}>Usually $39</div>

          <div className="font-bebas leading-none text-white mb-1" style={{ fontSize: 96 }}>
            <sup className="font-bebas" style={{ fontSize: 40, verticalAlign: 'super', color: '#3d7bff' }}>$</sup>19
          </div>

          <p className="font-dm mb-9" style={{ fontSize: 14, color: '#888' }}>
            Complete Ebook · Instant Digital Access · Read Anywhere
          </p>

          <div className="flex flex-col gap-3 text-left mb-9">
            {includes.map((inc, i) => (
              <div key={i} className="flex items-center gap-3 font-dm" style={{ fontSize: 15, color: '#e2e2e2' }}>
                <div
                  className="flex-shrink-0 flex items-center justify-center rounded-full text-xs"
                  style={{ width: 20, height: 20, background: 'rgba(26,92,255,0.2)', color: '#3d7bff' }}
                >✓</div>
                {inc}
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center gap-3">
            <CtaButton label="🛒  Buy Now For $19" fullWidth />
            <p className="font-dm flex items-center gap-1" style={{ fontSize: 12, color: '#555' }}>
              🔒 30-Day Money-Back Guarantee · Secure Checkout
            </p>
          </div>
        </div>
      </FadeIn>
    </section>
  )
}
