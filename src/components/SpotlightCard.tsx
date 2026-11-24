import type { CSSProperties, MouseEvent, ReactNode } from 'react'

// Tarjeta con luz violeta que sigue al cursor.
export function SpotlightCard({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <div
      onMouseMove={onMove}
      style={{ '--x': '50%', '--y': '0%' } as CSSProperties}
      className={`group relative overflow-hidden rounded-3xl border border-white/15 bg-night/70 transition-colors duration-500 hover:border-lilac/60 ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--x) var(--y), rgba(139,115,245,.38), transparent 65%)',
        }}
      />
      <div className="relative">{children}</div>
    </div>
  )
}
