import { Backdrop } from '../components/Backdrop'
import { Reveal } from '../components/Reveal'
import { SpotlightCard } from '../components/SpotlightCard'
import { CollageTile } from '../components/CollageTile'
import { ArrowLeft, ArrowUpRight } from '@phosphor-icons/react'
import { Link } from '../lib/router'
import type { Category } from '../data/sections'

export function PageHeader({
  eyebrow,
  title,
  blurb,
  back,
}: {
  eyebrow: string
  title: string
  blurb: string
  back: { to: string; label: string }
}) {
  return (
    <header className="grain relative isolate overflow-hidden pb-24 pt-40 md:pb-36 md:pt-52">
      <Backdrop variant="page" />
      {/* fundido inferior: el encabezado se disuelve en el contenido, sin corte */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-48 md:h-72"
        style={{
          background:
            'linear-gradient(180deg, rgba(5,3,12,0) 0%, rgba(8,5,26,.45) 40%, rgba(6,4,18,.85) 72%, #05030c 100%)',
        }}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
        <Link
          to={back.to}
          className="anim-rise inline-flex items-center gap-3 text-sm tracking-[0.25em] text-white/85 uppercase transition-colors hover:text-mist"
        >
          <ArrowLeft size={16} />
          {back.label}
        </Link>
        <p
          className="anim-rise mt-10 flex items-center gap-4 text-sm tracking-[0.35em] text-mist uppercase"
          style={{ animationDelay: '.15s' }}
        >
          <span className="h-px w-12 bg-mist" />
          {eyebrow}
        </p>
        <h1
          className="anim-rise mt-6 text-[clamp(2.8rem,9vw,8rem)] leading-[1.04] uppercase md:mt-8"
          style={{ animationDelay: '.3s' }}
        >
          {title}
        </h1>
        <p
          className="anim-rise mt-8 max-w-xl md:mt-12 text-xl leading-relaxed text-white/90 md:text-2xl"
          style={{ animationDelay: '.5s' }}
        >
          {blurb}
        </p>
      </div>
    </header>
  )
}

export default function CategoryPage({ category }: { category: Category }) {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title={category.title}
        blurb={category.blurb}
        back={{ to: '/', label: 'Inicio' }}
      />
      <section className="relative bg-ink pb-32 pt-16">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          {category.subs.length === 0 && (
            <Reveal>
              <p className="py-10 text-center text-lg tracking-[0.12em] text-white/80 uppercase">
                Próximamente: {category.title.toLowerCase()} de eventos
              </p>
            </Reveal>
          )}
          {category.subs.some((s) => s.photos) ? (
            // Fotografía: cada evento es un casillero 4:5 como en Contenido para Redes (centrados)
            <div className="flex flex-wrap justify-center gap-4 md:gap-6">
              {category.subs.map((s, i) => {
                const ph = s.photos ?? []
                const pick = (n: number) => ph[Math.min(n, ph.length - 1)]?.src
                return (
                  <Reveal key={s.slug} delay={i * 90} className="w-[calc(50%-0.5rem)] md:w-[calc((100%-3rem)/3)]">
                    <CollageTile
                      to={`/${category.slug}/${s.slug}`}
                      // muchas fotos superpuestas cubriendo todo el casillero, como una pila de tomas del evento
                      layers={[
                        { src: pick(2), cls: 'left-[-14%] top-[-6%] w-[56%] -rotate-6' },
                        { src: pick(3), cls: 'right-[-16%] top-[-4%] w-[58%] rotate-6' },
                        { src: pick(5), cls: 'left-[26%] top-[-9%] w-[46%] -rotate-2' },
                        { src: pick(6), cls: 'left-[-8%] top-[16%] w-[50%] rotate-3' },
                        { src: pick(7), cls: 'right-[-10%] top-[18%] w-[52%] -rotate-3' },
                        { src: pick(ph.length - 2), cls: 'left-[36%] top-[10%] w-[28%] -rotate-4' },
                        { src: pick(8), cls: 'left-[-16%] top-[40%] w-[48%] -rotate-5' },
                        { src: pick(9), cls: 'right-[-14%] top-[38%] w-[50%] rotate-4' },
                        { src: pick(0), cls: 'left-[24%] top-[34%] w-[50%] rotate-2' },
                        { src: pick(10), cls: 'left-[-6%] top-[62%] w-[54%] -rotate-3' },
                        { src: pick(11), cls: 'right-[-14%] top-[60%] w-[56%] rotate-5' },
                        { src: pick(ph.length - 1), cls: 'left-[-8%] bottom-[-12%] w-[30%] rotate-6' },
                        { src: pick(1), cls: 'left-[22%] bottom-[-8%] w-[52%] -rotate-2' },
                        { src: pick(4), cls: 'right-[-12%] bottom-[-10%] w-[44%] rotate-3' },
                      ]}
                      top={s.date}
                      title={s.title}
                      bottom={s.kind}
                    />
                  </Reveal>
                )
              })}
            </div>
          ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {category.subs.map((s, i) => (
              <Reveal key={s.slug} delay={i * 100}>
                <Link to={`/${category.slug}/${s.slug}`} className="block rounded-3xl">
                  <SpotlightCard>
                    <div className="flex min-h-[300px] flex-col justify-between p-8">
                      <div className="flex items-start justify-between">
                        <span className="font-title text-lg text-white/70">0{i + 1}</span>
                        <span className="grid h-11 w-11 place-items-center rounded-full border border-white/40 transition-[rotate,background-color,color] duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-ink">
                          <ArrowUpRight />
                        </span>
                      </div>
                      <div>
                        {(s.date || s.place) && (
                          <p className="mb-3 text-sm tracking-[0.25em] text-white/75 uppercase">
                            {[s.date, s.place].filter(Boolean).join(' · ')}
                          </p>
                        )}
                        <h2 className="text-3xl uppercase">{s.title}</h2>
                        <p className="mt-3 text-lg text-white/85">{s.blurb}</p>
                      </div>
                    </div>
                  </SpotlightCard>
                </Link>
              </Reveal>
            ))}
          </div>
          )}
        </div>
      </section>
    </>
  )
}
