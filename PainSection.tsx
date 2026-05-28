interface Props { children: React.ReactNode }

export default function SectionLabel({ children }: Props) {
  return (
    <p className="font-dm text-xs font-bold tracking-[3px] uppercase mb-4"
       style={{ color: '#3d7bff' }}>
      {children}
    </p>
  )
}
