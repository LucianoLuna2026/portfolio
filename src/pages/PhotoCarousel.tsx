import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { CaretLeft, CaretRight } from '@phosphor-icons/react'
import { Reveal } from '../components/Reveal'
import { Lightbox } from './ProjectPage'

type Photo = { src: string; alt: string; ratio: number }

const FOCUS_MS = 2000 // tiempo que cada foto queda enfocada
const MOVE_MS = 1000 // duración del deslizamiento

// Carrusel de fotos de un evento: fotos una al lado de la otra en su proporción original (sin recortar).
// La foto del centro queda enfocada 2 s y el resto difuminadas; luego el carrusel se desliza a la siguiente.
// Clic en la foto enfocada abre el visor; clic en otra la trae al centro. Se pausa con el mouse encima.
export function PhotoCarousel({ photos }: { photos: Photo[] }) {
  const n = photos.length
  // Lista triplicada para que el recorrido sea infinito: siempre nos movemos en la copia del medio.
  const items = [...photos, ...photos, ...photos]
  const [idx, setIdx] = useState(n)
  const [animate, setAnimate] = useState(true)
  const [paused, setPaused] = useState(false)
  const [open, setOpen] = useState<number | null>(null)
  const [size, setSize] = useState({ w: 0, h: 0, gap: 24 })
  const boxRef = useRef<HTMLDivElement>(null)
  const reduced =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // Medidas del contenedor (alto fijo por CSS, ancho según la pantalla)
  useLayoutEffect(() => {
    const el = boxRef.current
    if (!el) return
    const measure = () =>
      setSize({ w: el.clientWidth, h: el.clientHeight, gap: el.clientWidth < 768 ? 12 : 24 })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Se detiene si el carrusel sale de la pantalla o la pestaña queda en segundo plano (ahorra batería
  // y al volver sigue donde estaba).
  const [visible, setVisible] = useState(true)
  useEffect(() => {
    const el = boxRef.current
    if (!el) return
    let inView = true
    const update = () => setVisible(inView && !document.hidden)
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting
      update()
    })
    io.observe(el)
    document.addEventListener('visibilitychange', update)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [])

  // Avance automático: cuando una foto llega al centro (`arrived`), queda enfocada FOCUS_MS y pasa a la siguiente
  const [arrived, setArrived] = useState(0)
  useEffect(() => {
    if (paused || !visible || open !== null || reduced || n < 2) return
    const t = window.setTimeout(() => {
      setAnimate(true)
      setIdx((i) => i + 1)
    }, FOCUS_MS)
    return () => window.clearTimeout(t)
  }, [arrived, paused, visible, open, reduced, n])

  // Al terminar el deslizamiento: si salimos de la copia del medio, saltar sin animación a la posición equivalente
  const onMoved = () => {
    if (idx >= 2 * n || idx < n) {
      setAnimate(false)
      setIdx((i) => (i >= 2 * n ? i - n : i + n))
    }
    setArrived((a) => a + 1)
  }
  useEffect(() => {
    if (animate) return
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)))
    return () => cancelAnimationFrame(r)
  }, [animate])

  const go = (to: number) => {
    if (to === idx) return
    if (reduced) return setIdx(n + (((to % n) + n) % n)) // sin animación: posición directa
    setAnimate(true)
    setIdx(to)
  }

  // Posición de cada foto según su proporción, para centrar la enfocada
  const widths = items.map((p) => size.h * p.ratio)
  let acc = 0
  const lefts = widths.map((w) => {
    const l = acc
    acc += w + size.gap
    return l
  })
  const x = size.w / 2 - (lefts[idx] + widths[idx] / 2)
  const active = ((idx % n) + n) % n

  // Deslizar con el dedo (celular) para pasar de foto
  const touch = useRef<{ x: number; y: number } | null>(null)
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0]
    touch.current = { x: t.clientX, y: t.clientY }
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    const s = touch.current
    touch.current = null
    if (!s) return
    const t = e.changedTouches[0]
    const dx = t.clientX - s.x
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(t.clientY - s.y)) go(idx + (dx < 0 ? 1 : -1))
  }

  // Flechas del teclado cuando el foco está en el carrusel
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(idx + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(idx - 1)
    }
  }

  const ctrl =
    'grid h-11 w-11 place-items-center rounded-full border border-white/30 text-white/85 transition-colors hover:bg-white hover:text-ink'

  return (
    <Reveal>
      <div
        className="relative -mx-6 md:-mx-10"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
        onPointerLeave={(e) => e.pointerType === 'mouse' && setPaused(false)}
        onKeyDown={onKeyDown}
      >
        {/* brillo morado de fondo */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: 'radial-gradient(50% 55% at 50% 50%, rgba(91,67,214,.4), transparent 75%)' }}
        />
        <div
          ref={boxRef}
          className="relative h-[52vw] overflow-hidden sm:h-[46vw] md:h-[440px] lg:h-[540px]"
          style={{
            maskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
            WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
          }}
          role="region"
          aria-roledescription="carrusel"
          aria-label="Fotos del evento"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div
            className="absolute inset-y-0 left-0 flex"
            style={{
              gap: size.gap,
              transform: `translate3d(${x}px,0,0)`,
              transition: animate && !reduced ? `transform ${MOVE_MS}ms cubic-bezier(.65,0,.35,1)` : 'none',
              visibility: size.w ? 'visible' : 'hidden',
              willChange: 'transform',
            }}
            onTransitionEnd={(e) => e.target === e.currentTarget && onMoved()}
          >
            {items.map((p, k) => {
              const d = Math.abs(k - idx)
              const isActive = d === 0
              return (
                <button
                  key={k}
                  type="button"
                  tabIndex={d <= 1 ? 0 : -1}
                  aria-hidden={d > 2}
                  aria-label={isActive ? `Ampliar: ${p.alt}` : `Ver: ${p.alt}`}
                  onClick={() => (isActive ? setOpen(active) : go(k))}
                  className={`h-full shrink-0 overflow-hidden rounded-xl border bg-night ${
                    isActive
                      ? 'cursor-zoom-in border-white/20 shadow-[0_30px_70px_-20px_rgba(139,115,245,.6)]'
                      : 'cursor-pointer border-white/5'
                  }`}
                  style={{
                    width: widths[k],
                    opacity: isActive ? 1 : 0.4,
                    transform: `scale(${isActive ? 1 : 0.9})`,
                    // el difuminado solo en las fotos cercanas (las lejanas quedan fuera de la vista)
                    filter: d <= 3 ? `blur(${isActive ? 0 : 6}px) saturate(${isActive ? 1 : 0.7})` : undefined,
                    // capa propia para las cercanas: el enfoque/desenfoque lo hace la GPU sin redibujar
                    // toda la tira de fotos en cada cuadro (mucho más fluido en celulares)
                    willChange: d <= 3 ? 'transform, opacity, filter' : undefined,
                    transition:
                      reduced || !animate
                        ? 'none'
                      : `opacity ${MOVE_MS}ms ease, transform ${MOVE_MS}ms cubic-bezier(.65,0,.35,1), filter ${MOVE_MS}ms ease, box-shadow ${MOVE_MS}ms ease`,
                  }}
                >
                  {/* solo se cargan las fotos cercanas; las lejanas se piden cuando se van acercando */}
                  <img
                    src={p.src}
                    alt={p.alt}
                    loading={d <= 4 ? 'eager' : 'lazy'}
                    decoding="async"
                    draggable={false}
                    className="block h-full w-full"
                  />
                </button>
              )
            })}
          </div>
        </div>

        {/* controles sutiles */}
        <div className="mt-8 flex items-center justify-center gap-6">
          <button type="button" onClick={() => go(idx - 1)} aria-label="Foto anterior" className={ctrl}>
            <CaretLeft aria-hidden />
          </button>
          {/* el contador se anuncia a lectores de pantalla solo si el carrusel no avanza solo */}
          <span
            aria-live={reduced ? 'polite' : 'off'}
            className="min-w-[5.5rem] text-center text-sm tracking-[0.3em] text-white/80 tabular-nums"
          >
            {String(active + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </span>
          <button type="button" onClick={() => go(idx + 1)} aria-label="Foto siguiente" className={ctrl}>
            <CaretRight aria-hidden />
          </button>
        </div>
      </div>
      {open !== null && <Lightbox pieces={photos} index={open} onClose={() => setOpen(null)} onChange={setOpen} />}
    </Reveal>
  )
}
