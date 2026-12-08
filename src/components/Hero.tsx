import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Backdrop } from './Backdrop'
import { ArrowRight, CaretDown } from '@phosphor-icons/react'
import { Link, useRouter } from '../lib/router'
import { intro, INTRO_OFFSET } from '../lib/intro'
import { LogoReveal } from './LogoReveal'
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
  const wrapRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const dimRef = useRef<HTMLDivElement>(null)
  const flyRef = useRef<HTMLDivElement>(null)

  // Efecto al bajar: el inicio queda fijo mientras logo, foto, burbujas y enlaces se achican,
  // se desenfocan y desaparecen hacia atrás; la palabra "Portfolio" sube y queda como título
  // de "Explora mi trabajo", que aparece en el mismo lugar.
  useEffect(() => {
    const stage = ref.current
    const wrap = wrapRef.current
    const title = titleRef.current
    const dim = dimRef.current
    const explore = document.getElementById('explora')
    const target = document.getElementById('portfolio-title')
    const fly = flyRef.current
    const flyText = fly?.firstElementChild as HTMLElement | null
    if (!stage || !wrap || !title || !dim || !explore || !target || !fly || !flyText) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const recede = [...stage.querySelectorAll<HTMLElement>('[data-recede]')]
    let d = 0 // px que se desplaza el inicio antes de quedar fijo (si es más alto que la pantalla)
    let T = 1 // recorrido del efecto en px
    let titleTop = 0 // posición (en pantalla) de "Portfolio" con el inicio fijo
    let offset = 0 // distancia del título "Portfolio" al borde superior de "Explora mi trabajo"
    let linksGap = 0 // distancia de los accesos rápidos al título "Portfolio" del inicio
    const links = recede.find((el) => el.dataset.recede === 'late')
    // En pantallas chicas todo es más chico: el mismo desenfoque relativo pide menos píxeles de blur
    // (se ve igual y la GPU del celular trabaja mucho menos)
    let k = 1
    let raf = 0
    let goal = 0 // progreso según el scroll (0 → 1)
    let cur = 0 // progreso mostrado: sigue a `goal` con inercia (movimiento suave)
    let last = 0

    const clamp = (x: number) => Math.min(1, Math.max(0, x))
    const smooth = (x: number) => x * x * (3 - 2 * x) // arranca y termina suave
    const range = (p: number, a: number, b: number) => smooth(clamp((p - a) / (b - a)))

    const render = (p: number) => {
      // "Portfolio" en movimiento: una capa fija por encima de todo (nunca la tapa el bloque que
      // sube, no tiembla con el scroll). Empieza exactamente sobre el título del inicio, baja solo en
      // vertical siguiendo el scroll y termina exactamente sobre el título de "Explora mi trabajo".
      const moving = goal > 0 && goal < 1
      title.style.opacity = goal <= 0 ? '' : '0'
      target.style.opacity = goal >= 1 ? '1' : '0'
      fly.style.opacity = moving ? '1' : '0'
      const path = titleTop + (offset - titleTop) * smooth(goal)
      if (moving) flyText.style.transform = `translate3d(0, ${path}px, 0)`
      dim.style.opacity = String(0.55 * smooth(p))
      for (const el of recede) {
        if (el.dataset.recede === 'late') {
          // Accesos rápidos: se desenfocan rápido y suben por detrás de "Portfolio" hasta esconderse
          const r = range(goal, 0.02, 0.4)
          if (r <= 0) {
            el.style.transform = ''
            el.style.filter = ''
            el.style.opacity = ''
            el.style.pointerEvents = ''
            el.style.visibility = ''
          } else {
            const y = path - titleTop - linksGap * r
            el.style.transform = `translate3d(0, ${y}px, 0) scale(${1 - 0.12 * r})`
            el.style.filter = `blur(${(10 * k * r).toFixed(1)}px)`
            el.style.opacity = String(1 - r)
            el.style.pointerEvents = r > 0.5 ? 'none' : ''
            // ya invisible: se deja de dibujar
            el.style.visibility = r >= 1 ? 'hidden' : ''
          }
          continue
        }
        const r = range(p, 0, 0.85)
        if (r <= 0) {
          el.style.transform = ''
          el.style.filter = ''
          el.style.opacity = ''
          el.style.pointerEvents = ''
          el.style.visibility = ''
        } else {
          // se aleja hacia atrás: más chico, borroso y transparente
          el.style.transform = `scale(${1 - 0.15 * r})`
          el.style.filter = `blur(${(12 * k * r).toFixed(1)}px)`
          el.style.opacity = String(1 - r)
          el.style.pointerEvents = r > 0.85 ? 'none' : ''
          // ya invisible: se deja de dibujar (y se frenan sus animaciones de fondo)
          el.style.visibility = r >= 1 ? 'hidden' : ''
        }
      }
    }

    // Cada cuadro el progreso mostrado se acerca al del scroll (inercia ~0,25 s), sin saltos
    const tick = (now: number) => {
      const dt = last ? Math.min(64, now - last) : 16
      last = now
      cur += (goal - cur) * (1 - Math.exp(-dt / 250))
      if (Math.abs(goal - cur) < 0.0005) cur = goal
      render(cur)
      if (cur !== goal) raf = requestAnimationFrame(tick)
      else last = 0
    }

    const update = (instant = false) => {
      const next = clamp((window.scrollY - d) / T)
      // fuera del recorrido del efecto (más abajo o arriba de todo) no hay nada que recalcular
      if (!instant && next === goal && cur === goal) return
      goal = next
      if (instant) {
        cur = goal
        render(cur)
        return
      }
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(tick)
    }

    const layout = () => {
      title.style.transform = ''
      const vh = window.innerHeight
      k = window.innerWidth < 768 ? 0.6 : 1
      const stageH = stage.offsetHeight
      const top = Math.min(0, vh - stageH)
      stage.style.top = `${top}px`
      d = -top
      // recorrido largo: el efecto avanza despacio mientras se baja
      T = Math.round(vh * 1.3)
      wrap.style.height = `${stageH + T}px`
      // "Explora mi trabajo" se superpone: termina el efecto justo cuando llega arriba de la pantalla
      explore.style.marginTop = `${-vh}px`
      const sr = stage.getBoundingClientRect()
      const tr = title.getBoundingClientRect()
      const er = explore.getBoundingClientRect()
      const gr = target.getBoundingClientRect()
      titleTop = top + (tr.top - sr.top)
      offset = gr.top - er.top
      if (links) {
        const prev = links.style.transform
        links.style.transform = ''
        linksGap = links.getBoundingClientRect().top - tr.top
        links.style.transform = prev
      }
      update(true)
    }

    const onScroll = () => update()
    layout()
    const ro = new ResizeObserver(layout)
    ro.observe(stage)
    ro.observe(explore)
    window.addEventListener('resize', layout)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('resize', layout)
      window.removeEventListener('scroll', onScroll)
      explore.style.marginTop = ''
      target.style.opacity = ''
      title.style.opacity = ''
      fly.style.opacity = '0'
    }
  }, [])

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
    <div ref={wrapRef} className="relative">
    <section
      ref={ref}
      className="grain sticky top-0 isolate min-h-[100svh] overflow-hidden"
      style={{ '--mx': 0, '--my': 0 } as CSSProperties}
    >
      <Backdrop />

      {/* Sin z-index propio: así el difuminado negro (a todo el ancho) puede quedar entre la foto y los textos */}
      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center px-6 pb-6 pt-24 md:px-10 md:pt-28 lg:pt-24">
        {/* logo detrás: la cabeza lo tapa apenas en el borde inferior, se lee completo */}
        <div data-recede="layer" className="relative z-[2]">
        {/* primero aparece el nombre y después baja la franja "Diseño gráfico y producción audiovisual" */}
        <LogoReveal
          alt="Luciano Luna, diseño gráfico y producción audiovisual"
          nameDelay={250 + offset}
          priority
          // estático: no se mueve con el cursor
          className="w-[min(88vw,360px)] md:w-[600px] lg:w-[720px]"
        />
        </div>

        {/* foto + burbujas */}
        <div className="relative -mt-[6px] w-[min(88vw,340px)] md:-mt-[12px] md:w-[440px] lg:-mt-[15px] lg:w-[480px]">
          {/* aura detrás de la figura */}
          <div
            aria-hidden
            className="absolute left-1/2 top-[18%] z-[1] h-[90%] w-[150%] -translate-x-1/2 rounded-full blur-3xl"
            style={{
              background: 'radial-gradient(closest-side, rgba(139,115,245,.75), rgba(91,67,214,.38) 55%, transparent 78%)',
            }}
          />
          {/* destello blanco detrás de la figura: aparece y desaparece suavemente */}
          <div data-recede="layer" aria-hidden className="absolute inset-x-0 top-[2%] z-[1] h-[78%]">
            {/* la animación va en el contenedor y el desenfoque fijo adentro: se dibuja una sola vez */}
            <div
              className="h-full w-full will-change-[transform,opacity]"
              style={{
                animation: 'hero-flash 4s ease-in-out infinite',
                animationDelay: `${1800 + offset}ms`,
                opacity: 0,
              }}
            >
              <div
                className="h-full w-full rounded-full blur-2xl"
                style={{
                  background:
                    'radial-gradient(closest-side, #fff, rgba(248,245,255,.6) 38%, rgba(230,222,255,.18) 62%, transparent 76%)',
                }}
              />
            </div>
          </div>
          <div
            className="relative z-10"
            style={{
              // solo hacia los costados: en vertical queda fija para no tapar las letras del logo
              transform: 'translate3d(calc(var(--mx) * 10px), 0, 0)',
              transition: 'transform .5s ease-out',
            }}
          >
            {/* recorte: solo se ve desde el brazo flexionado hacia arriba; abajo se disuelve */}
            <div
              data-recede="layer"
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
              <div data-recede>
              <div
                className="animate-float whitespace-nowrap rounded-full border border-white/40 bg-ink/65 px-5 py-2.5 text-[13px] tracking-[0.2em] text-white uppercase shadow-[0_10px_30px_-10px_rgba(91,67,214,.7)] md:bg-ink/55 md:px-7 md:backdrop-blur-md md:py-3.5 md:text-[15px]"
                style={{ animationDelay: c.d }}
              >
                <span className="mr-2.5 inline-block h-1.5 w-1.5 rounded-full bg-lilac align-middle [animation:pulse-dot_2.4s_ease-in-out_infinite] md:h-2 md:w-2" />
                {c.label}
              </div>
              </div>
            </div>
          ))}
        </div>

        {/* título grande, apoyado sobre la parte baja de la foto; al bajar sube y queda como título de "Explora mi trabajo" */}
        <div ref={titleRef} className="relative z-30 -mt-[54px] md:-mt-[84px] lg:-mt-[92px]">
        <h1
          className="anim-rise text-[13.5vw] leading-[0.95] uppercase md:text-[104px] lg:text-[112px]"
          style={delay(700)}
        >
          <span className="bg-gradient-to-r from-white via-mist to-lilac bg-clip-text text-transparent">Portfolio</span>
          <span className="sr-only"> de Luciano Luna: diseño gráfico, edición de video y fotografía</span>
        </h1>
        </div>

        {/* enlaces rápidos */}
        <div data-recede="late" className="relative z-30 mt-5 flex flex-col items-center text-center md:mt-6">
          <div
            className="anim-rise flex flex-wrap items-center justify-center gap-x-8 gap-y-3 md:gap-x-12"
            style={delay(950)}
          >
            {quick.map((c) => (
              <Link
                key={c.id}
                to="/"
                scrollTo={c.id}
                className="group/btn inline-flex items-center gap-2.5 text-[15px] tracking-[0.2em] text-white uppercase transition-colors duration-500 hover:text-mist md:text-[18px] md:tracking-[0.22em]"
              >
                <span className="relative pb-1">
                  {c.title}
                  <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-[0.3] bg-white/50 transition-transform duration-500 group-hover/btn:scale-x-100 group-hover/btn:bg-mist" />
                </span>
                <ArrowRight
                  width={18}
                  height={18}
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
            className="anim-fade mt-2 grid h-10 w-10 place-items-center rounded-full text-white/55 transition-colors duration-500 hover:text-white"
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
      {/* se oscurece a medida que el inicio "se va atrás" */}
      <div ref={dimRef} aria-hidden className="pointer-events-none absolute inset-0 z-[25] bg-ink opacity-0" />
    </section>

    {/* "Portfolio" mientras baja: capa fija por encima de "Explora mi trabajo" (ver efecto arriba) */}
    <div ref={flyRef} aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-20 opacity-0">
      <div className="mx-auto flex max-w-7xl justify-center px-6 will-change-transform md:px-10">
        <h2 className="text-[13.5vw] leading-[0.95] uppercase md:text-[104px] lg:text-[112px]">
          <span className="bg-gradient-to-r from-white via-mist to-lilac bg-clip-text text-transparent">Portfolio</span>
        </h2>
      </div>
    </div>
    </div>
  )
}
