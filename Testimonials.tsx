import { CSSProperties, ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
  style?: CSSProperties
}

export default function SectionTitle({ children, className = '', style = {} }: Props) {
  return (
    <h2
      className={`font-bebas leading-none mb-4 text-white ${className}`}
      style={{ fontSize: 'clamp(36px,5vw,64px)', ...style }}
    >
      {children}
    </h2>
  )
}
