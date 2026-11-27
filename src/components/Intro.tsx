import { useEffect, useState } from 'react'
import { intro } from '../lib/intro'
import logo from '../assets/img/logo.png'

// Cortina de carga: aparece el logotipo y se abre hacia arriba revelando el inicio.
export function Intro() {
  const [phase, setPhase] = useState<'in' | 'out' | 'done'>(intro.active ? 'in' : 'done')

  useEffect(() => {
    if (!intro.active) return
    // con "reducir movimiento" la cortina dura lo mínimo
    const hold = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 300 : 1100
    const t1 = setTimeout(() => setPhase('out'), hold)
    const t2 = setTimeout(() => {
      intro.active = false
      setPhase('done')
    }, hold + 900)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  if (phase === 'done') return null
  return (
    <div
      aria-hidden
      className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-ink"
      style={{
        transform: phase === 'out' ? 'translateY(-100%)' : 'none',
        transition: 'transform .9s cubic-bezier(.76,0,.24,1)',
        background:
          'radial-gradient(80% 60% at 50% 110%, rgba(155,134,242,.55), transparent 70%), linear-gradient(180deg,#05030c,#120b45)',
      }}
    >
      <img
        src={logo}
        alt=""
        width={1420}
        height={297}
        fetchPriority="high"
        className="w-[min(70vw,420px)]"
        style={{
          animation: 'rise 1s .1s cubic-bezier(.22,1,.36,1) both',
          opacity: phase === 'out' ? 0 : undefined,
          transition: 'opacity .4s',
        }}
      />
      <span
        className="absolute bottom-0 left-0 h-px w-full origin-left bg-mist"
        style={{ animation: 'line-x 1.1s .1s cubic-bezier(.22,1,.36,1) both' }}
      />
    </div>
  )
}
