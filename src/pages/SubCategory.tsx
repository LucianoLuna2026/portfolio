import { Reveal } from '../components/Reveal'
import { SpotlightCard } from '../components/SpotlightCard'
import { ArrowUpRight } from '@phosphor-icons/react'
import { Link } from '../lib/router'
import { PageHeader } from './Category'
import { EventsCollage } from './EventsCollage'
import type { Category, Project, SubCategory } from '../data/sections'

// Casillero 4:5 de un proyecto de contenido para redes: collage difuminado que se enfoca al pasar el mouse.
function TileProject({ category, sub, project }: { category: Category; sub: SubCategory; project: Project }) {
  const p = project.pieces ?? []
  const layers = [
    { img: p[0], cls: 'left-[-8%] top-[2%] w-[62%] -rotate-6' },
    { img: p[1], cls: 'right-[-10%] top-[10%] w-[56%] rotate-6' },
    { img: p[2], cls: 'left-[4%] bottom-[-8%] w-[52%] rotate-3' },
    { img: p[3], cls: 'right-[2%] bottom-[-4%] w-[48%] -rotate-3' },
  ]
  return (
    <Link to={`/${category.slug}/${sub.slug}/${project.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/15 bg-night transition-colors duration-500 [container-type:inline-size] group-hover:border-lilac/60">
        <div
          aria-hidden
          className="absolute inset-0 opacity-60 blur-[7px] saturate-75 transition-all duration-700 ease-out group-hover:scale-[1.06] group-hover:opacity-100 group-hover:blur-[0px] group-hover:saturate-100"
          style={{
            maskImage: 'radial-gradient(ellipse 80% 75% at 50% 50%, #000 45%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 75% at 50% 50%, #000 45%, transparent 100%)',
          }}
        >
          {layers.map((l, i) =>
            l.img ? (
              <img
                key={i}
                src={l.img.src}
                alt=""
                className={`absolute rounded-lg object-cover shadow-[0_12px_30px_rgba(5,3,12,.55)] ${l.cls}`}
              />
            ) : null,
          )}
        </div>
        {/* velo violeta/negro para integrar el collage con el fondo */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 38% at 50% 50%, rgba(5,3,12,.7), transparent 80%), linear-gradient(180deg, rgba(42,27,120,.35), rgba(5,3,12,.55))',
          }}
        />
        <div className="absolute inset-0 grid place-items-center px-[6cqw] text-center">
          <div>
            <p className="text-[clamp(.7rem,4cqw,1rem)] tracking-[0.3em] text-white uppercase [text-shadow:0_2px_14px_rgba(5,3,12,.9)]">
              {project.year}
            </p>
            <h2 className="font-title mt-[3cqw] text-[8.4cqw] leading-[1.02] uppercase [-webkit-text-stroke:0.03em_#fff] [text-shadow:0_2px_22px_rgba(5,3,12,.9)] [overflow-wrap:anywhere]">
              {project.client}
            </h2>
            <p className="mt-[4cqw] text-[clamp(.65rem,3.4cqw,.85rem)] tracking-[0.22em] text-white/90 uppercase">
              {project.industry}
            </p>
          </div>
        </div>
      </div>
    </Link>
  )
}

// Casillero final: invitación para el próximo cliente, con emojis totalmente difuminados de fondo.
function YourBrandTile() {
  const emojis = [
    { e: '🛍️', cls: 'left-[6%] top-[8%] text-[22cqw] -rotate-12' },
    { e: '✨', cls: 'right-[8%] top-[6%] text-[18cqw] rotate-6' },
    { e: '😎', cls: 'left-[40%] top-[30%] text-[24cqw] rotate-3' },
    { e: '🤩', cls: 'left-[4%] bottom-[10%] text-[22cqw] rotate-12' },
    { e: '📲', cls: 'right-[6%] top-[42%] text-[20cqw] -rotate-6' },
    { e: '💕', cls: 'right-[18%] bottom-[6%] text-[22cqw] rotate-6' },
  ]
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/15 bg-night [container-type:inline-size]">
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(70% 60% at 30% 20%, rgba(91,67,214,.55), transparent 70%), radial-gradient(70% 60% at 80% 90%, rgba(155,134,242,.4), transparent 70%)',
        }}
      />
      <div aria-hidden className="absolute inset-0 blur-[14px] saturate-125">
        {emojis.map((x, i) => (
          <span
            key={x.e}
            className={`absolute select-none leading-none opacity-80 animate-float ${x.cls}`}
            style={{ animationDelay: `${i * 0.8}s` }}
          >
            {x.e}
          </span>
        ))}
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 38% at 50% 50%, rgba(5,3,12,.7), transparent 80%), linear-gradient(180deg, rgba(42,27,120,.3), rgba(5,3,12,.5))',
        }}
      />
      <div className="absolute inset-0 grid place-items-center px-[6cqw] text-center">
        <div>
          <p className="text-[clamp(.7rem,4cqw,1rem)] tracking-[0.3em] text-white uppercase [text-shadow:0_2px_14px_rgba(5,3,12,.9)]">
            Próximamente
          </p>
          <h2 className="font-title mt-[3cqw] text-[8.4cqw] leading-[1.02] uppercase [-webkit-text-stroke:0.03em_#fff] [text-shadow:0_2px_22px_rgba(5,3,12,.9)]">
            Tu marca
          </h2>
          <p className="mx-auto mt-[4cqw] max-w-[85%] text-[clamp(.65rem,3.4cqw,.85rem)] leading-relaxed tracking-[0.18em] text-white/90 uppercase">
            Te ayudo a formar comunidad en base a piezas gráficas
          </p>
        </div>
      </div>
    </div>
  )
}

// Página lista para recibir los trabajos de esta sub categoría.
export default function SubCategoryPage({ category, sub }: { category: Category; sub: SubCategory }) {
  return (
    <>
      <PageHeader
        eyebrow={category.title}
        title={sub.title}
        blurb={sub.blurb}
        back={{ to: `/${category.slug}`, label: category.title }}
      />
      <section className="relative bg-ink pb-32 pt-16">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          {sub.videos ? (
            // Tres videos verticales 9:16 uno al lado del otro; en celular se desplazan de lado.
            <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
              {sub.videos.map((v, i) => (
                <Reveal key={v.src} delay={i * 100} className="w-[68vw] max-w-[360px] shrink-0 snap-center md:w-auto md:max-w-none md:shrink">
                  <video
                    className="block w-full rounded-md bg-night shadow-[0_30px_60px_-24px_rgba(91,67,214,.6)]"
                    style={{ aspectRatio: '9 / 16' }}
                    src={v.src}
                    poster={v.poster}
                    aria-label={v.label}
                    controls
                    playsInline
                    preload="metadata"
                  />
                </Reveal>
              ))}
            </div>
          ) : sub.collage ? (
            <EventsCollage {...sub.collage} />
          ) : sub.layout === 'tiles' && sub.projects ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
              {sub.projects.map((pr, i) => (
                <Reveal key={pr.slug} delay={i * 90}>
                  <TileProject category={category} sub={sub} project={pr} />
                </Reveal>
              ))}
              {/* Si queda sola en su fila, se centra (columna central en PC, centrada en celular) */}
              <Reveal
                delay={sub.projects.length * 90}
                className={`${sub.projects.length % 3 === 0 ? 'md:col-start-2' : ''} ${
                  sub.projects.length % 2 === 1 ? 'col-span-2 mx-auto w-[calc(50%-0.5rem)] md:col-span-1 md:mx-0 md:w-auto' : ''
                }`}
              >
                <YourBrandTile />
              </Reveal>
            </div>
          ) : sub.projects && sub.projects.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {sub.projects.map((pr, i) => (
                <Reveal key={pr.slug} delay={i * 100}>
                  <Link to={`/${category.slug}/${sub.slug}/${pr.slug}`} className="block">
                    <SpotlightCard>
                      <div className="relative flex min-h-[340px] flex-col justify-between p-8">
                        {pr.cover && (
                          <>
                            <div
                              aria-hidden
                              className="pointer-events-none absolute inset-0 grid place-items-center p-4"
                            >
                              <img
                                src={pr.cover}
                                alt=""
                                className="max-h-[92%] max-w-[92%] object-contain opacity-45 blur-[7px] saturate-75 transition-all duration-700 ease-out group-hover:scale-125 group-hover:opacity-100 group-hover:blur-[0px] group-hover:saturate-100"
                              />
                            </div>
                            <div
                              aria-hidden
                              className="pointer-events-none absolute inset-0"
                              style={{
                                background:
                                  'linear-gradient(180deg, rgba(5,3,12,.15) 0%, rgba(5,3,12,0) 35%, rgba(5,3,12,.92) 100%)',
                              }}
                            />
                          </>
                        )}
                        <div className="relative flex items-start justify-between">
                          <span className="text-sm tracking-[0.25em] text-white/75 uppercase">
                            Cliente
                          </span>
                          <span className="grid h-11 w-11 place-items-center rounded-full border border-white/40 transition-all duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-ink">
                            <ArrowUpRight />
                          </span>
                        </div>
                        <div className="relative">
                          <h2 className="text-4xl uppercase">{pr.client}</h2>
                          <p className="mt-3 text-lg text-white/85">{pr.industry}</p>
                        </div>
                      </div>
                    </SpotlightCard>
                  </Link>
                </Reveal>
              ))}
            </div>
          ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Reveal key={i} delay={(i % 3) * 90}>
                <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-2xl border border-dashed border-white/25 bg-gradient-to-br from-indigo/40 via-night to-ink">
                  <div
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-violet/25 to-transparent"
                  />
                  <span className="font-title relative text-5xl text-white/25">0{i + 1}</span>
                </div>
              </Reveal>
            ))}
          </div>
          )}
          {!sub.collage && !sub.videos && (
          <Reveal>
            <p className="mt-12 text-center text-lg tracking-[0.12em] text-white/80 uppercase">
              {sub.projects?.length ? 'Próximamente más proyectos' : `Próximamente: trabajos de ${sub.title}`}
            </p>
          </Reveal>
          )}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {category.subs
              .filter((s) => s.slug !== sub.slug)
              .map((s) => (
                <Link
                  key={s.slug}
                  to={`/${category.slug}/${s.slug}`}
                  className="rounded-full border border-white/35 px-6 py-3 text-sm tracking-[0.16em] uppercase transition-colors hover:bg-white hover:text-ink"
                >
                  {s.title}
                </Link>
              ))}
          </div>
        </div>
      </section>
    </>
  )
}
