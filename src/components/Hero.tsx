import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Backdrop } from './Backdrop'
import { ArrowRight, CaretDown } from '@phosphor-icons/react'
import { Link, useRouter } from '../lib/router'
import { intro, INTRO_OFFSET } from '../lib/intro'
import logo from '../assets/img/logo.png'
import yo from '../assets/img/yo.webp'

// Burbujas alrededor de la foto (en celular se apoyan sobre los bordes de la foto)
const chips = [
  { label: 'Branding', pos: 'left-[-3%] top-[30%] md:left-[-36%] md:top-[30%]', d: '0s', enter: 1500 },
  { label: 'Edición', pos: 'right-[-3%] top-[44%] md:right-[-32%] md:top-[38%]', d: '1.2s', enter: 1700 },
  { label: 'Eventos', pos: 'left-[-1%] top-[60%] md:left-[-28%] md:top-[60%]', d: '2.2s', enter: 1900 },
  { label: 'Redes', pos: 'right-[0%] top-[72%] md:right-[-24%] md:top-[64%]', d: '3s', enter: 2100 },
]

// Accesos rápidos: bajan a las secciones del inicio
const quick = [
  { id: 'explora', title: 'Explora mi trabajo' },
  { id: 'sobre-mi', title: 'Sobre mí' },
]

// Proporción de la foto "yo" (900x1516) y parte visible: desde donde empieza el brazo flexionado hacia arriba
const YO_W = 900
const YO_H = 1516
const CROP = 0.66

const grainSvg =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"

const silhouetteMask: CSSProperties = {
  WebkitMaskImage: `url(${yo})`,
  maskImage: `url(${yo})`,
  WebkitMaskSize: '100% 100%',
  maskSize: '100% 100%',
}

// Bloque de presentación (igual en PC y celular): foto grande al centro con el logo detrás,
// burbujas alrededor, título "Portfolio" y enlaces rápidos debajo sobre un difuminado negro.
export function Hero() {
  const { navigate } = useRouter()
  const [offset] = useState(intro.active ? INTRO_OFFSET : 0)
  const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms + offset}ms` })
  const ref = useRef<HTMLElement>(null)

  // Parallax suave con el cursor (sin re-renderizar React).
  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect()
        el.style.setProperty('--mx', String(((e.clientX - r.left) / r.width - 0.5) * 2))
        el.style.setProperty('--my', String(((e.clientY - r.top) / r.height - 0.5) * 2))
      })
    }
    el.addEventListener('pointermove', onMove)
    return () => {
      el.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section
      ref={ref}
      className="grain relative isolate overflow-hidden"
      style={{ '--mx': 0, '--my': 0 } as CSSProperties}
    >
      <Backdrop />

      {/* Sin z-index propio: así el difuminado negro (a todo el ancho) puede quedar entre la foto y los textos */}
      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center px-6 pb-6 pt-24 md:min-h-0 md:justify-start md:px-10 md:pt-28 lg:pt-24">
        {/* logo detrás: la cabeza lo tapa apenas en el borde inferior, se lee completo */}
        <img
          src={logo}
          alt="Luciano Luna, diseño gráfico y producción audiovisual"
          width={1420}
          height={297}
          fetchPriority="high"
          className="anim-rise relative z-[2] h-auto w-[min(88vw,360px)] md:w-[600px] lg:w-[720px]"
          style={{
            ...delay(250),
            transform: 'translate3d(calc(var(--mx) * -6px), calc(var(--my) * -4px), 0)',
            transition: 'transform .6s ease-out',
          }}
        />

        {/* foto + burbujas */}
        <div className="relative -mt-[5px] w-[min(88vw,340px)] md:-mt-[9px] md:w-[440px] lg:-mt-[10px] lg:w-[480px]">
          {/* aura detrás de la figura */}
          <div
            aria-hidden
            className="absolute left-1/2 top-[18%] z-[1] h-[90%] w-[150%] -translate-x-1/2 rounded-full blur-3xl"
            style={{
              background: 'radial-gradient(closest-side, rgba(139,115,245,.75), rgba(91,67,214,.38) 55%, transparent 78%)',
            }}
          />
          <div
            className="relative z-10"
            style={{
              transform: 'translate3d(calc(var(--mx) * 10px), calc(var(--my) * 6px), 0)',
              transition: 'transform .5s ease-out',
            }}
          >
            {/* recorte: solo se ve desde el brazo flexionado hacia arriba; abajo se disuelve */}
            <div
              style={{
                aspectRatio: `${YO_W} / ${YO_H * CROP}`,
                minHeight: 0, // sin esto la foto completa estira el recorte
                clipPath: 'inset(-60px -60px 0 -60px)',
                maskImage: 'linear-gradient(180deg, #000 72%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(180deg, #000 72%, transparent 100%)',
              }}
            >
              <div
                className="relative"
                style={{
                  animation: 'photo-in 1.6s cubic-bezier(.22,1,.36,1) both',
                  animationDelay: `${500 + offset}ms`,
                  filter: 'drop-shadow(0 0 26px rgba(139,115,245,.55))',
                }}
              >
                <img src={yo} alt="Luciano Luna" width={YO_W} height={YO_H} fetchPriority="high" className="block h-auto w-full" />
                {/* tinte violeta ligado a la silueta */}
                <div
                  aria-hidden
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(91,67,214,.0) 15%, rgba(91,67,214,.5) 50%, rgba(155,134,242,.8) 70%), linear-gradient(100deg, rgba(120,95,235,.45), transparent 45%)',
                    mixBlendMode: 'color',
                    ...silhouetteMask,
                  }}
                />
                {/* grano sobre la silueta */}
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-50 mix-blend-overlay"
                  style={{ backgroundImage: grainSvg, ...silhouetteMask }}
                />
              </div>
            </div>
          </div>

          {/* burbujas */}
          {chips.map((c) => (
            <div key={c.label} className={`anim-fade absolute z-30 ${c.pos}`} style={delay(c.enter)}>
              <div
                className="animate-float whitespace-nowrap rounded-full border border-white/40 bg-ink/55 px-5 py-2.5 text-[13px] tracking-[0.2em] text-white uppercase shadow-[0_10px_30px_-10px_rgba(91,67,214,.7)] backdrop-blur-md md:px-7 md:py-3.5 md:text-[15px]"
                style={{ animationDelay: c.d }}
              >
                <span className="mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-lilac align-middle [animation:pulse-dot_2.4s_ease-in-out_infinite] md:h-2 md:w-2" />
                {c.label}
              </div>
            </div>
          ))}
        </div>

        {/* título grande, apoyado sobre la parte baja de la foto */}
        <h1
          className="anim-rise relative z-30 -mt-[54px] text-[13.5vw] leading-[0.95] uppercase md:-mt-[84px] md:text-[104px] lg:-mt-[92px] lg:text-[112px]"
          style={delay(700)}
        >
          <span className="bg-gradient-to-r from-white via-mist to-lilac bg-clip-text text-transparent">Portfolio</span>
          <span className="sr-only"> de Luciano Luna: diseño gráfico, edición de video y fotografía</span>
        </h1>

        {/* frase corta y enlaces rápidos */}
        <div className="relative z-30 mt-3 flex flex-col items-center text-center">
          <p className="anim-rise text-sm tracking-[0.3em] text-mist uppercase md:text-base" style={delay(850)}>
            Conoce mi trabajo
          </p>
          <div
            className="anim-rise mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 md:gap-x-8"
            style={delay(950)}
          >
            {quick.map((c) => (
              <Link
                key={c.id}
                to="/"
                scrollTo={c.id}
                className="group/btn inline-flex items-center gap-2 text-[12px] tracking-[0.22em] text-white/85 uppercase transition-colors duration-500 hover:text-white md:text-[13px] md:tracking-[0.24em]"
              >
                <span className="relative pb-1">
                  {c.title}
                  <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-[0.3] bg-white/50 transition-transform duration-500 group-hover/btn:scale-x-100 group-hover/btn:bg-mist" />
                </span>
                <ArrowRight
                  width={14}
                  height={14}
                  aria-hidden
                  className="opacity-60 transition-transform duration-500 group-hover/btn:translate-x-1"
                />
              </Link>
            ))}
          </div>
          {/* flecha sutil: deslizar para conocer más */}
          <button
            type="button"
            onClick={() => navigate('/', { scrollTo: 'explora' })}
            aria-label="Deslizar para conocer más"
            className="anim-fade mt-1 grid h-10 w-10 place-items-center rounded-full text-white/55 transition-colors duration-500 hover:text-white"
            style={delay(2000)}
          >
            <CaretDown size={22} aria-hidden className="animate-float" />
          </button>
        </div>
      </div>

      {/* difuminado negro a todo el ancho, desde abajo hacia la foto: da contraste al título y los enlaces */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[46%] md:h-[48%]"
        style={{
          background:
            'linear-gradient(0deg, #05030c 0%, rgba(5,3,12,.94) 28%, rgba(5,3,12,.65) 58%, rgba(5,3,12,0) 100%)',
        }}
      />
    </section>
  )
}
