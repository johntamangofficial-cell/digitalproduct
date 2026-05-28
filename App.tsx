import CtaButton from './CtaButton'
import { officialCover, showingBook, modelBook } from '../assets/images'

const heroImages = [
  { src: officialCover, label: 'The Official Cover', sub: 'Discipline · Focus · Transformation', center: false },
  { src: showingBook, label: 'Silence Today. Dominate Tomorrow.', sub: 'Move in silence. Return unstoppable.', center: true },
  { src: modelBook, label: '7 Chapters', sub: 'Complete transformation system', center: false },
]

export default function Hero() {
  return (
    <section
      className="relative flex flex-col items-center justify-center text-center overflow-hidden"
      style={{ minHeight: '100vh', padding: '80px 24px 80px', background: '#060609' }}
    >
      {/* Glow blobs */}
      <div className="absolute pointer-events-none rounded-full"
        style={{ width: 700, height: 700, background: 'radial-gradient(circle, rgba(26,92,255,0.18) 0%, transparent 70%)', top: '10%', left: '50%', transform: 'translateX(-50%)' }} />
      <div className="absolute pointer-events-none"
        style={{ width: 400, height: 300, background: 'radial-gradient(ellipse, rgba(26,92,255,0.08) 0%, transparent 70%)', bottom: '10%', left: '30%' }} />

      {/* Badge */}
      <div className="relative z-10 inline-flex items-center gap-2 font-dm font-semibold tracking-[2px] uppercase mb-7 rounded-full"
        style={{ background: 'rgba(26,92,255,0.12)', border: '1px solid rgba(26,92,255,0.35)', padding: '6px 20px', fontSize: 12, color: '#7aa3ff' }}>
        <span className="animate-blink rounded-full" style={{ width: 6, height: 6, background: '#7aa3ff', display: 'inline-block' }} />
        The Book That Changes Everything
      </div>

      {/* H1 */}
      <h1
        className="relative z-10 font-bebas text-white"
        style={{ fontSize: 'clamp(60px,10vw,120px)', lineHeight: 0.88, letterSpacing: 2, marginBottom: 12 }}
      >
        DISAPPEAR. COMEBACK.<br />
        <span style={{ color: '#3d7bff' }}>UNRECOGNIZED.</span>
      </h1>

      {/* Subtitle */}
      <p className="relative z-10 font-dm"
        style={{ fontSize: 'clamp(16px,2vw,20px)', color: '#888', maxWidth: 560, margin: '0 auto 28px', lineHeight: 1.7 }}>
        For every person who knows they're capable of more —<br />
        <strong style={{ color: '#e2e2e2' }}>but life keeps proving them wrong.</strong>
      </p>

      {/* CTA */}
      <div className="relative z-10 mb-4">
        <CtaButton label="Yes — I Want To Transform" />
        <p className="font-dm mt-3 flex items-center justify-center gap-1" style={{ fontSize: 13, color: '#555' }}>
          🔒 Instant Digital Access · Only $19 · No Fluff
        </p>
      </div>

      {/* Hero Images */}
      <div
        className="relative z-10 w-full grid"
        style={{ gridTemplateColumns: '1fr 1.4fr 1fr', gap: 16, maxWidth: 900, margin: '56px auto 0', alignItems: 'end' }}
      >
        {heroImages.map((img, i) => (
          <div
            key={i}
            className="relative overflow-hidden"
            style={{
              borderRadius: img.center ? 20 : 16,
              border: img.center ? '1px solid rgba(26,92,255,0.3)' : '1px solid rgba(255,255,255,0.08)',
              height: img.center ? 380 : 280,
              boxShadow: img.center ? '0 0 60px rgba(26,92,255,0.2), 0 30px 80px rgba(0,0,0,0.6)' : 'none',
            }}
          >
            <img src={img.src} alt={img.label} className="w-full h-full object-cover object-top block" />
            <div
              className="absolute bottom-0 left-0 right-0 text-center"
              style={{ background: 'linear-gradient(to top, rgba(6,6,9,0.95) 0%, transparent 60%)', padding: '24px 16px 16px' }}
            >
              <strong className="block font-dm" style={{ fontSize: 15, color: '#ffffff' }}>{img.label}</strong>
              <p className="font-dm tracking-wider uppercase" style={{ fontSize: 13, color: '#888' }}>{img.sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
