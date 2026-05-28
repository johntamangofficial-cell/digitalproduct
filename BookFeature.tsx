import { useHover } from '../hooks/useHover'

const CHECKOUT = 'https://whop.com/checkout/plan_WM9DeIpiSbeTy'

interface Props {
  label?: string
  className?: string
  fullWidth?: boolean
}

export default function CtaButton({ label = 'Get The Book — $19', className = '', fullWidth = false }: Props) {
  const { hovered, onMouseEnter, onMouseLeave } = useHover()

  return (
    <a
      href={CHECKOUT}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`inline-flex items-center gap-3 font-dm font-bold tracking-wide rounded-full cursor-pointer transition-all duration-300 no-underline ${fullWidth ? 'w-full justify-center' : ''} ${className}`}
      style={{
        background: hovered ? '#1349d4' : '#1a5cff',
        color: '#fff',
        padding: '18px 44px',
        fontSize: 17,
        transform: hovered ? 'translateY(-2px)' : 'translateY(0)',
        boxShadow: hovered
          ? '0 12px 56px rgba(26,92,255,0.55)'
          : '0 8px 40px rgba(26,92,255,0.4)',
        textDecoration: 'none',
      }}
    >
      {label}
      <span
        className="flex items-center justify-center rounded-full text-sm transition-transform duration-300"
        style={{
          width: 28,
          height: 28,
          background: 'rgba(255,255,255,0.2)',
          transform: hovered ? 'translateX(3px)' : 'translateX(0)',
        }}
      >
        →
      </span>
    </a>
  )
}
