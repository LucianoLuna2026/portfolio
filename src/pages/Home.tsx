import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { Backdrop } from '../components/Backdrop'
import { Reveal } from '../components/Reveal'
import { Skills } from '../components/Skills'
import { SpotlightCard } from '../components/SpotlightCard'
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react'
import { Link, useRouter } from '../lib/router'
import { categories } from '../data/sections'
import { intro, INTRO_OFFSET } from '../lib/intro'
import logo from '../assets/img/logo.png'
import yo from '../assets/img/yo.webp'


const chips = [
  { label: 'Branding', pos: 'md:left-[2%] md:top-[30%]', d: '0s', enter: 1500 },
  { label: 'Edición', pos: 'md:right-[0%] md:top-[40%]', d: '1.2s', enter: 1700 },
  { label: 'Eventos', pos: 'md:left-[0%] md:top-[70%]', d: '2.2s', enter: 1900 },
  { label: 'Redes', pos: 'md:right-[6%] md:top-[66%]', d: '3s', enter: 2100 },
]

function Hero() {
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
      className="grain relative isolate min-h-[100svh] overflow-hidden md:min-h-0"
      style={{ '--mx': 0, '--my': 0 } as CSSProperties}
    >
      <Backdrop />

      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-7xl grid-cols-1 px-6 md:min-h-0 md:grid-cols-2 md:px-10">
        {/* Texto */}
        <div className="flex flex-col justify-center pb-6 pt-32 md:py-32 md:pr-6">
          <img
            src={logo}
            alt="Luciano Luna, diseño gráfico y producción audiovisual"
            className="anim-rise w-[min(100%,480px)]"
            style={delay(250)}
          />
          <p
            className="anim-rise mt-8 max-w-md text-xl leading-relaxed text-white/90 md:text-[22px]"
            style={delay(600)}
          >
            Branding y contenido para marcas. Imagen en movimiento, piezas gráficas y narrativa visual
            con identidad propia.
          </p>

          <div className="anim-rise mt-10 flex flex-wrap items-center gap-x-8 gap-y-3" style={delay(850)}>
            {categories.map((c) => (
              <Link
                key={c.slug}
                to={`/${c.slug}`}
                className="group/btn inline-flex items-center gap-2 text-[13px] tracking-[0.24em] text-white/75 uppercase transition-colors duration-500 hover:text-white"
              >
                <span className="relative pb-1">
                  {c.title}
                  <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-[0.3] bg-white/50 transition-transform duration-500 group-hover/btn:scale-x-100 group-hover/btn:bg-mist" />
                </span>
                <ArrowRight
                  width={14}
                  height={14}
                  className="opacity-60 transition-transform duration-500 group-hover/btn:translate-x-1"
                />
              </Link>
            ))}
          </div>

          <div className="anim-rise mt-14 border-t border-white/20 pt-6" style={delay(1100)}>
            <p className="font-title text-4xl">07</p>
            <p className="mt-1 text-sm tracking-[0.18em] text-white/75 uppercase">Años de trayectoria</p>
          </div>
        </div>

        {/* Imagen */}
        <div className="relative flex flex-wrap content-start gap-3 pb-24 pt-2 md:block md:pb-0 md:pt-0">
          {/* aura detrás de la figura */}
          <div
            aria-hidden
            className="absolute bottom-[-6%] left-1/2 hidden h-[85%] w-[100%] -translate-x-1/2 rounded-full blur-3xl md:block"
            style={{
              background:
                'radial-gradient(closest-side, rgba(139,115,245,.8), rgba(91,67,214,.4) 55%, transparent 78%)',
              transform: 'translate3d(calc(var(--mx) * 10px), calc(var(--my) * 8px), 0)',
              transition: 'transform .6s ease-out',
            }}
          />

          <div
            className="absolute bottom-0 left-1/2 top-32 hidden md:block"
            style={{
              transform: 'translate3d(calc(-50% + var(--mx) * 14px), calc(var(--my) * 8px), 0)',
              transition: 'transform .5s ease-out',
            }}
          >
            <div
              className="relative h-full"
              style={{
                animation: 'photo-in 1.6s cubic-bezier(.22,1,.36,1) both',
                animationDelay: `${500 + offset}ms`,
                filter: 'drop-shadow(0 0 26px rgba(139,115,245,.55))',
              }}
            >
              <img src={yo} alt="Luciano Luna" className="h-full w-auto max-w-none" />
              {/* tinte violeta que sube desde la base, ligado a la silueta */}
              <div
                aria-hidden
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(91,67,214,.0) 20%, rgba(91,67,214,.55) 70%, rgba(155,134,242,.8) 100%), linear-gradient(100deg, rgba(120,95,235,.45), transparent 45%)',
                  mixBlendMode: 'color',
                  WebkitMaskImage: `url(${yo})`,
                  maskImage: `url(${yo})`,
                  WebkitMaskSize: '100% 100%',
                  maskSize: '100% 100%',
                }}
              />
              {/* grano sobre la silueta */}
              <div
                aria-hidden
                className="absolute inset-0 opacity-50 mix-blend-overlay"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                  WebkitMaskImage: `url(${yo})`,
                  maskImage: `url(${yo})`,
                  WebkitMaskSize: '100% 100%',
                  maskSize: '100% 100%',
                }}
              />
            </div>
          </div>

          {/* etiquetas flotantes */}
          {chips.map((c) => (
            <div
              key={c.label}
              className={`anim-fade md:absolute ${c.pos}`}
              style={delay(c.enter)}
            >
              <div
                className="animate-float rounded-full border border-white/35 bg-ink/50 px-5 py-2 text-[13px] tracking-[0.2em] text-white uppercase backdrop-blur-md"
                style={{ animationDelay: c.d }}
              >
                <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-lilac align-middle [animation:pulse-dot_2.4s_ease-in-out_infinite]" />
                {c.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* fundido inferior: el hero se disuelve en el siguiente bloque */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-44 md:h-56"
        style={{
          background:
            'linear-gradient(180deg, rgba(5,3,12,0) 0%, rgba(8,5,26,.55) 45%, #05030c 100%)',
        }}
      />

      {/* indicador de scroll */}
      <button
        type="button"
        onClick={() => navigate('/', { scrollTo: 'sobre-mi' })}
        className="anim-fade absolute bottom-6 left-6 z-20 hidden items-center gap-4 text-[13px] tracking-[0.3em] text-white/85 uppercase md:flex"
        style={delay(2200)}
      >
        <span className="relative block h-12 w-px overflow-hidden bg-white/25">
          <span className="absolute inset-0 bg-white [animation:scroll-cue_2s_ease-in-out_infinite]" />
        </span>
        Sobre mí
      </button>
    </section>
  )
}

function Marquee() {
  const words = ['Diseño Gráfico', 'Edición de Video', 'Branding', 'Eventos', 'Contenido para Redes']
  const row = (
    <div className="flex shrink-0 items-center">
      {words.map((w) => (
        <div key={w} className="flex items-center">
          <span className="font-title text-outline px-8 text-4xl uppercase md:text-6xl">{w}</span>
          <span className="h-3 w-3 rotate-45 bg-lilac" />
        </div>
      ))}
    </div>
  )
  return (
    <div
      aria-hidden
      className="relative overflow-hidden bg-ink py-6"
      style={{ WebkitTextStroke: '1px rgba(255,255,255,.55)' }}
    >
      <div className="animate-marquee flex w-max">
        {row}
        {row}
      </div>
    </div>
  )
}

const about: { text: string; side: 'left' | 'right' }[] = [
  {
    text: 'Mi nombre es Luciano, tengo 21 años y me dedico a este gran rubro hace 7 años.',
    side: 'left',
  },
  {
    text: 'Actualmente soy estudiante avanzado de la Licenciatura en Diseño Multimedia en la UNLaR (Universidad Nacional de La Rioja, Argentina).',
    side: 'right',
  },
  {
    text: 'Transformo marcas a través del branding y el contenido visual. Diseñador multidisciplinario que integra tendencias y tecnologías con IA para agilizar proyectos y generar impacto.',
    side: 'left',
  },
]

function About() {
  return (
    <section
      id="sobre-mi"
      className="relative isolate scroll-mt-0 overflow-hidden py-28 md:py-40"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          maskImage: 'linear-gradient(180deg, transparent 0%, #000 22%, #000 72%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 22%, #000 72%, transparent 100%)',
          background:
            'radial-gradient(70% 40% at 80% 0%, rgba(91,67,214,.45), transparent 70%), radial-gradient(70% 45% at 10% 100%, rgba(42,27,120,.75), transparent 72%)',
        }}
      />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="mb-6 flex items-center gap-4 text-sm tracking-[0.35em] text-mist uppercase">
            <span className="h-px w-12 bg-mist" />
            Sobre mí
          </p>
        </Reveal>
        <Reveal delay={100} as="h2">
          <span className="block text-[clamp(3rem,10vw,8.5rem)] leading-[0.95] uppercase">
            Quien
            <span className="bg-gradient-to-r from-white via-mist to-lilac bg-clip-text text-transparent">
              {' '}
              soy
            </span>
          </span>
        </Reveal>

        <div className="mt-16 space-y-14 md:mt-24 md:space-y-20">
          {about.map((p, i) => (
            <Reveal key={i} delay={80} className={p.side === 'right' ? 'md:ml-auto md:max-w-[88%]' : 'md:max-w-[92%]'}>
              <p
                className={`border-white/50 text-[clamp(1.15rem,2.1vw,1.85rem)] leading-[1.5] tracking-[0.06em] text-white uppercase ${
                  p.side === 'right'
                    ? 'border-r pr-6 text-right md:pr-10'
                    : 'border-l pl-6 md:pl-10'
                }`}
              >
                {p.text}
              </p>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  )
}

function Explore() {
  return (
    <section className="relative isolate overflow-hidden py-28 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          maskImage: 'linear-gradient(180deg, transparent 0%, #000 22%, #000 72%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 22%, #000 72%, transparent 100%)',
          background:
            'linear-gradient(180deg, rgba(5,3,12,0) 0%, rgba(11,7,32,.9) 30%, rgba(11,7,32,.9) 70%, rgba(5,3,12,0) 100%), radial-gradient(80% 60% at 50% 120%, rgba(217,204,255,.4), rgba(91,67,214,.3) 40%, transparent 72%)',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <Reveal as="h2">
          <span className="block text-[clamp(2.4rem,6vw,5rem)] leading-none uppercase">
            Explora mi trabajo
          </span>
        </Reveal>
        <Reveal delay={100}>
          <p className="mt-5 max-w-xl text-xl text-white/85">
            Tres disciplinas, un mismo criterio visual. Elige por dónde empezar.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={i * 120} className={`h-full ${i === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}>
              <SpotlightCard className="h-full">
                <div className="p-8 md:p-10">
                  <div className="flex items-start justify-between">
                    <span className="font-title text-lg text-white/70">0{i + 1}</span>
                    <Link
                      to={`/${c.slug}`}
                      aria-label={`Ir a ${c.title}`}
                      className="grid h-12 w-12 place-items-center rounded-full border border-white/40 transition-all duration-500 hover:rotate-45 hover:bg-white hover:text-ink"
                    >
                      <ArrowUpRight />
                    </Link>
                  </div>
                  <h3 className="mt-16 text-4xl uppercase md:text-5xl">{c.title}</h3>
                  <p className="mt-4 max-w-sm text-lg text-white/85">{c.blurb}</p>
                  <ul className="mt-8 divide-y divide-white/15 border-y border-white/15">
                    {/* Fotografía (menuDirect): una sola opción "Eventos" que lleva a la página con todos los eventos */}
                    {(c.menuDirect
                      ? [{ slug: 'eventos', title: 'Eventos', to: `/${c.slug}` }]
                      : c.subs.map((s) => ({ slug: s.slug, title: s.title, to: `/${c.slug}/${s.slug}` }))
                    ).map((s) => (
                      <li key={s.slug}>
                        <Link
                          to={s.to}
                          className="group/row flex items-center justify-between py-4 text-lg tracking-wide text-white/90 transition-all duration-300 hover:pl-3 hover:text-white"
                        >
                          {s.title}
                          <ArrowRight
                            width={20}
                            className="opacity-50 transition-all duration-300 group-hover/row:translate-x-1 group-hover/row:opacity-100"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Explore />
    </>
  )
}
