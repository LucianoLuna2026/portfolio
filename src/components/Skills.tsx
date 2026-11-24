import type { CSSProperties, ReactNode } from 'react'
import { Reveal, useInView } from './Reveal'
import { SpotlightCard } from './SpotlightCard'

// Logos simplificados en blanco (trazo/relleno currentColor).
const icon = 'h-full w-full'

const Adobe = ({ letters }: { letters: string }) => (
  <svg viewBox="0 0 48 48" className={icon} aria-hidden>
    <rect x="3" y="3" width="42" height="42" rx="9" fill="none" stroke="currentColor" strokeWidth="2.6" />
    <text
      x="24"
      y="32"
      textAnchor="middle"
      fill="currentColor"
      fontSize="22"
      style={{ fontFamily: "'Walkway Black', sans-serif" }}
    >
      {letters}
    </text>
  </svg>
)

const CapCut = () => (
  <svg viewBox="0 0 48 48" className={icon} aria-hidden fill="currentColor">
    <path
      fillRule="evenodd"
      d="M0.90 6.75 0.38 7.65 0.00 9.15 0.00 17.40 12.67 23.93 12.60 24.07 0.00 30.60 0.00 38.85 0.22 39.90 0.60 40.73 1.57 41.85 2.77 42.52 4.27 42.90 34.88 42.90 35.70 42.75 36.90 42.30 37.50 41.92 38.40 41.02 39.07 39.60 39.23 37.88 39.38 37.80 47.92 42.38 47.85 34.73 27.30 24.00 27.75 23.62 47.92 13.05 47.92 5.55 39.45 10.05 39.23 9.97 39.07 8.32 38.40 6.90 37.50 6.00 36.90 5.62 36.00 5.25 34.95 5.02 4.27 5.02 2.40 5.55 1.57 6.08ZM4.35 35.85 19.88 27.68 35.48 35.85ZM4.27 12.07 35.40 12.07 20.02 20.18 17.93 19.20Z"
    />
  </svg>
)

const Gemini = () => (
  <svg viewBox="0 0 24 24" className={icon} aria-hidden fill="currentColor">
    <path d="M12 0C12 6.6 17.4 12 24 12 17.4 12 12 17.4 12 24 12 17.4 6.6 12 0 12 6.6 12 12 6.6 12 0Z" />
  </svg>
)

const ChatGPT = () => (
  <svg viewBox="0 0 48 48" className={icon} aria-hidden fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round">
    {[0, 60, 120].map((r) => (
      <rect key={r} x="17" y="3.5" width="14" height="25" rx="7" transform={`rotate(${r} 24 24)`} />
    ))}
    {[0, 60, 120].map((r) => (
      <rect key={`b${r}`} x="17" y="19.5" width="14" height="25" rx="7" transform={`rotate(${r} 24 24)`} />
    ))}
  </svg>
)

const Claude = () => (
  <svg viewBox="0 0 48 48" className={icon} aria-hidden stroke="currentColor" strokeLinecap="round" strokeWidth="3.4">
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i * 30 * Math.PI) / 180
      const r1 = 5
      const r2 = i % 2 ? 17 : 21
      return <line key={i} x1={24 + Math.cos(a) * r1} y1={24 + Math.sin(a) * r1} x2={24 + Math.cos(a) * r2} y2={24 + Math.sin(a) * r2} />
    })}
  </svg>
)

type Tech = { name: string; level: number; icons: { label: string; node: ReactNode }[] }

const tech: Tech[] = [
  { name: 'Photoshop', level: 100, icons: [{ label: 'Photoshop', node: <Adobe letters="Ps" /> }] },
  { name: 'CapCut', level: 100, icons: [{ label: 'CapCut', node: <CapCut /> }] },
  {
    name: 'Inteligencia artificial',
    level: 90,
    icons: [
      { label: 'Gemini', node: <Gemini /> },
      { label: 'ChatGPT', node: <ChatGPT /> },
      { label: 'Claude', node: <Claude /> },
    ],
  },
  { name: 'Illustrator', level: 75, icons: [{ label: 'Illustrator', node: <Adobe letters="Ai" /> }] },
]

const soft = ['Creatividad', 'Trabajo en equipo', 'Aprendizaje continuo y adaptabilidad', 'Resolución de problemas']

function Bar({ level, delay }: { level: number; delay: number }) {
  const [ref, inView] = useInView<HTMLDivElement>(0.4)
  return (
    <div ref={ref} className="h-2.5 overflow-hidden rounded-full bg-white/12">
      <div
        className="h-full rounded-full bg-gradient-to-r from-violet via-lilac to-white shadow-[0_0_18px_rgba(155,134,242,.7)]"
        style={{
          width: inView ? `${level}%` : '0%',
          transition: `width 1.6s cubic-bezier(.22,1,.36,1) ${delay}ms`,
        }}
      />
    </div>
  )
}

export function Skills() {
  return (
    <section id="habilidades" className="relative isolate overflow-hidden py-28 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 40% at 15% 20%, rgba(91,67,214,.4), transparent 70%), radial-gradient(55% 40% at 90% 85%, rgba(42,27,120,.7), transparent 72%)',
          maskImage: 'linear-gradient(180deg, transparent 0%, #000 22%, #000 78%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 22%, #000 78%, transparent 100%)',
        }}
      />
      <div className="relative mx-auto max-w-6xl px-6 md:px-10">
        <Reveal>
          <p className="mb-6 flex items-center gap-4 text-sm tracking-[0.35em] text-mist uppercase">
            <span className="h-px w-12 bg-mist" />
            Lo que hago
          </p>
        </Reveal>
        <Reveal delay={100} as="h2">
          <span className="block text-[clamp(3rem,10vw,8.5rem)] leading-[0.95] uppercase">
            <span className="bg-gradient-to-r from-white via-mist to-lilac bg-clip-text text-transparent">
              Habilidades
            </span>
          </span>
        </Reveal>

        <div className="mt-16 grid gap-16 md:mt-24 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          {/* Técnicas */}
          <div>
            <Reveal>
              <h3 className="mb-8 text-2xl uppercase md:text-3xl">Técnicas</h3>
            </Reveal>
            <ul className="space-y-8">
              {tech.map((t, i) => (
                <li key={t.name}>
                  <Reveal delay={i * 90}>
                    <div className="flex items-center gap-4 md:gap-5">
                      <div className="flex shrink-0 items-center gap-2">
                        {t.icons.map((ic) => (
                          <span
                            key={ic.label}
                            title={ic.label}
                            className="grid h-11 w-11 place-items-center rounded-xl border border-white/25 bg-white/5 p-2 text-white md:h-12 md:w-12"
                          >
                            {ic.node}
                          </span>
                        ))}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="mb-3 text-lg tracking-[0.1em] uppercase md:text-xl">
                          {t.name}
                          {t.icons.length > 1 && (
                            <span className="ml-3 text-sm tracking-[0.12em] text-white/75 normal-case">
                              {t.icons.map((x) => x.label).join(' · ')}
                            </span>
                          )}
                        </p>
                        <Bar level={t.level} delay={i * 150} />
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          {/* Blandas */}
          <div>
            <Reveal>
              <h3 className="mb-8 text-2xl uppercase md:text-3xl">Blandas</h3>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2">
              {soft.map((s, i) => (
                <Reveal key={s} delay={i * 100}>
                  <SpotlightCard className="h-full">
                    <div className="flex h-full min-h-[150px] flex-col justify-between p-6" style={{} as CSSProperties}>
                      <span className="font-title text-lg text-white/70">0{i + 1}</span>
                      <p className="mt-6 text-xl leading-snug">{s}</p>
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
