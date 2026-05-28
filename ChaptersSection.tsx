const CHECKOUT = 'https://whop.com/checkout/plan_WM9DeIpiSbeTy'

export default function Footer() {
  return (
    <footer
      className="flex items-center justify-between flex-wrap gap-3 font-dm"
      style={{
        padding: '28px 32px',
        borderTop: '1px solid rgba(255,255,255,0.08)',
        background: '#060609',
        fontSize: 13,
        color: '#555',
      }}
    >
      <div className="font-bebas tracking-[3px]" style={{ fontSize: 18, color: '#555' }}>
        UNRECOGNIZED © 2024
      </div>
      <div className="flex gap-6">
        {['Privacy', 'Contact', 'Refund Policy'].map((label) => (
          <a
            key={label}
            href={CHECKOUT}
            className="transition-colors duration-200 no-underline"
            style={{ color: '#555' }}
            onMouseOver={(e) => (e.currentTarget.style.color = '#888')}
            onMouseOut={(e) => (e.currentTarget.style.color = '#555')}
          >
            {label}
          </a>
        ))}
      </div>
    </footer>
  )
}
