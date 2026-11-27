import { useEffect, useState } from 'react'
import { intro } from '../lib/intro'
import logo from '../assets/img/logo.png'
import { LogoReveal } from './LogoReveal'

// Cortina de carga: aparece el nombre, baja la franja del logotipo, lo recorre un brillo
// y la cortina se abre hacia arriba revelando el inicio.
export function Intro() {
  const [phase, setPhase] = useState<'in' | 'out' | 'done'>(intro.active ? 'in' : 'done')

  useEffect(() => {
    if (!intro.active) return
    // con "reducir movimiento" la cortina dura lo mínimo
    const hold = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 300 : 2300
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
      <div
        className="relative w-[min(70vw,420px)]"
        style={{ opacity: phase === 'out' ? 0 : undefined, transition: 'opacity .4s' }}
      >
        {/* primero el nombre, después baja la franja "Diseño gráfico y producción audiovisual" */}
        <LogoReveal alt="" nameDelay={100} priority />
        {/* brillo que recorre el logo (solo sobre sus trazos) */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(105deg, transparent 35%, rgba(255,255,255,.95) 50%, rgba(217,204,255,.6) 55%, transparent 65%)',
            backgroundSize: '220% 100%',
            backgroundRepeat: 'no-repeat',
            WebkitMaskImage: `url(${logo})`,
            maskImage: `url(${logo})`,
            WebkitMaskSize: '100% 100%',
            maskSize: '100% 100%',
            mixBlendMode: 'screen',
            animation: 'intro-shine .5s 1.8s ease-in-out both',
          }}
        />
      </div>
      <span
        className="absolute bottom-0 left-0 h-px w-full origin-left bg-mist"
        style={{ animation: 'line-x 2.1s .1s cubic-bezier(.22,1,.36,1) both' }}
      />
    </div>
  )
}
