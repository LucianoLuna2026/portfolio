import { Reveal } from '../components/Reveal'
import { Skills } from '../components/Skills'
import { SpotlightCard } from '../components/SpotlightCard'
import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react'
import { Link } from '../lib/router'
import { Hero } from '../components/Hero'
import { categories } from '../data/sections'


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
      // pb reducido: "Quien soy" y "Habilidades" forman un solo bloque ("Conoce un poco sobre mí")
      className="relative isolate scroll-mt-0 overflow-hidden pb-12 pt-28 md:pb-16 md:pt-40"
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
          <p className="eyebrow mb-6 text-center">Conoce un poco sobre mí</p>
        </Reveal>
        <Reveal delay={100} as="h2">
          <span className="block text-center text-[clamp(3rem,10vw,8.5rem)] leading-[0.95] uppercase">
            Quien
            <span className="bg-gradient-to-r from-white via-mist to-lilac bg-clip-text text-transparent">
              {' '}
              soy
            </span>
          </span>
        </Reveal>

        <div className="mt-16 space-y-14 md:mt-24 md:space-y-20">
          {about.map((p, i) => (
            <Reveal key={i} delay={80} className="mx-auto max-w-4xl">
              {/* separador corto entre bloques de texto */}
              {i > 0 && <span aria-hidden className="mx-auto mb-12 block h-px w-12 bg-mist/60 md:mb-16" />}
              <p className="text-center text-[clamp(1.15rem,2.1vw,1.85rem)] leading-[1.5] tracking-[0.06em] text-white uppercase">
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
    // Se superpone al inicio (ver Hero): arriba es transparente y deja ver el inicio que se va atrás;
    // más abajo se vuelve negro sólido para tapar el inicio cuando deja de estar fijo.
    <section id="explora" className="relative isolate z-10 overflow-hidden py-28 md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ background: 'linear-gradient(180deg, rgba(5,3,12,0) 0, rgba(5,3,12,.85) 55svh, #05030c 90svh)' }}
      />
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
        <div className="text-center">
        {/* Título "Portfolio": la misma palabra del inicio, que baja en vertical y queda acá */}
        <h2
          id="portfolio-title"
          className="inline-block text-[13.5vw] leading-[0.95] uppercase md:text-[104px] lg:text-[112px]"
        >
          <span className="bg-gradient-to-r from-white via-mist to-lilac bg-clip-text text-transparent">Portfolio</span>
        </h2>
        <Reveal delay={100}>
          <p className="mx-auto mt-5 max-w-xl text-xl text-white/85">
            Tres disciplinas, un mismo criterio visual. Elige por dónde empezar.
          </p>
        </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={250 + i * 120} className={`h-full ${i === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}>
              <SpotlightCard className="h-full">
                <div className="p-8 md:p-10">
                  <div className="flex items-start justify-between">
                    <span className="font-title text-lg text-white/70">0{i + 1}</span>
                    <Link
                      to={`/${c.slug}`}
                      aria-label={`Ir a ${c.title}`}
                      className="grid h-12 w-12 place-items-center rounded-full border border-white/40 transition-[rotate,background-color,color] duration-500 hover:rotate-45 hover:bg-white hover:text-ink focus-visible:rotate-45"
                    >
                      <ArrowUpRight />
                    </Link>
                  </div>
                  <h3 className="mt-16 text-4xl leading-[1.06] uppercase md:text-5xl">{c.title}</h3>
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
                          className="group/row flex items-center justify-between py-4 text-lg tracking-wide text-white/90 transition-colors duration-300 hover:text-white"
                        >
                          {/* el texto se desliza con transform (sin recalcular el diseño al pasar el mouse) */}
                          <span className="transition-[translate] duration-300 group-hover/row:translate-x-3 group-focus-visible/row:translate-x-3">
                            {s.title}
                          </span>
                          <ArrowRight
                            width={20}
                            aria-hidden
                            className="opacity-50 transition-[translate,opacity] duration-300 group-hover/row:translate-x-1 group-hover/row:opacity-100"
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
      {/* Primero el trabajo (lo que el cliente busca; aparece al bajar en el lugar del inicio),
          luego el carrusel de palabras y "Conoce un poco sobre mí": Quien soy + Habilidades */}
      <Explore />
      <Marquee />
      <About />
      <Skills />
    </>
  )
}
