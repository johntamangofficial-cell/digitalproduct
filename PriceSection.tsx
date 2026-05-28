import FadeIn from './FadeIn'
import SectionLabel from './SectionLabel'
import SectionTitle from './SectionTitle'

const testimonials = [
  {
    stars: '★★★★★',
    quote: "I was failing two subjects and couldn't focus for more than 10 minutes. Chapter 1 alone explained everything I was doing wrong. I've completely changed how I study.",
    name: 'Arjun S.',
    role: 'Engineering Student, 21',
  },
  {
    stars: '★★★★★',
    quote: "Spent 3 years in the same job level watching others get promoted. This book helped me understand it wasn't about working harder — it was about working differently.",
    name: 'Rahul M.',
    role: 'Marketing Manager, 29',
  },
  {
    stars: '★★★★★',
    quote: "My business was stuck at the same revenue for 14 months. After reading this, I disappeared from social media for 60 days and focused only on building. Revenue tripled.",
    name: 'Vikram P.',
    role: 'Freelancer & Entrepreneur, 26',
  },
]

export default function Testimonials() {
  return (
    <section
      className="text-center"
      style={{ padding: '80px 24px', background: '#0c0c12', borderTop: '1px solid rgba(255,255,255,0.08)' }}
    >
      <FadeIn><SectionLabel>What Readers Are Saying</SectionLabel></FadeIn>
      <FadeIn delay={100}><SectionTitle>Real People.<br />Real Change.</SectionTitle></FadeIn>

      <div className="grid gap-5 mx-auto mt-12 text-left" style={{ gridTemplateColumns: 'repeat(3,1fr)', maxWidth: 900 }}>
        {testimonials.map((t, i) => (
          <FadeIn key={i} delay={i * 100}>
            <div
              className="rounded-2xl p-7"
              style={{ background: '#111119', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <div className="tracking-widest mb-3.5" style={{ color: '#3d7bff', fontSize: 15 }}>{t.stars}</div>
              <p className="font-dm italic leading-relaxed mb-5" style={{ fontSize: 15, color: '#e2e2e2', lineHeight: 1.7 }}>
                "{t.quote}"
              </p>
              <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', marginBottom: 16 }} />
              <div className="font-dm font-bold" style={{ fontSize: 14, color: '#fff' }}>{t.name}</div>
              <div className="font-dm uppercase tracking-wide mt-0.5" style={{ fontSize: 12, color: '#888' }}>{t.role}</div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
