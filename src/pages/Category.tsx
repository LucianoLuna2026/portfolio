import { Backdrop } from '../components/Backdrop'
import { Reveal } from '../components/Reveal'
import { SpotlightCard } from '../components/SpotlightCard'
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
    <header className="grain relative isolate overflow-hidden pb-20 pt-40 md:pb-28 md:pt-52">
      <Backdrop variant="page" />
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
          className="anim-rise mt-5 text-[clamp(2.8rem,9vw,8rem)] leading-[0.95] uppercase"
          style={{ animationDelay: '.3s' }}
        >
          {title}
        </h1>
        <p
          className="anim-rise mt-8 max-w-xl text-xl leading-relaxed text-white/90 md:text-2xl"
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
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {category.subs.map((s, i) => (
              <Reveal key={s.slug} delay={i * 100}>
                <Link to={`/${category.slug}/${s.slug}`} className="block">
                  <SpotlightCard>
                    <div className="flex min-h-[300px] flex-col justify-between p-8">
                      <div className="flex items-start justify-between">
                        <span className="font-title text-lg text-white/70">0{i + 1}</span>
                        <span className="grid h-11 w-11 place-items-center rounded-full border border-white/40 transition-all duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-ink">
                          <ArrowUpRight />
                        </span>
                      </div>
                      <div>
                        <h2 className="text-3xl uppercase">{s.title}</h2>
                        <p className="mt-3 text-lg text-white/85">{s.blurb}</p>
                      </div>
                    </div>
                  </SpotlightCard>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
