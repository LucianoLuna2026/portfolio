import { Reveal } from './Reveal'
import { SpotlightCard } from './SpotlightCard'
import { ArrowUpRight, InstagramLogo, WhatsappLogo } from '@phosphor-icons/react'

const links = [
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    value: '3827 43-0544',
    href: 'https://wa.link/fnl7og',
    Icon: WhatsappLogo,
  },
  {
    key: 'instagram',
    label: 'Instagram',
    value: '@lucianolun4',
    href: 'https://www.instagram.com/lucianolun4/',
    Icon: InstagramLogo,
  },
]

const COPY = 'Hablemos de tu proyecto y contame lo que soñas para tu marca que yo lo hago realidad'

// Sección de contacto presente en todas las páginas: grande en el inicio, compacta en el resto.
export function Contact({ size = 'compact' }: { size?: 'large' | 'compact' }) {
  const large = size === 'large'
  return (
    <section
      id="contacto"
      // scroll-mt: al ir a "Contacto" desde el menú, el título no queda tapado por la barra fija
      className={`relative isolate scroll-mt-20 overflow-hidden ${large ? 'py-28 md:py-40' : 'py-16 md:py-20'}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 55% at 50% 100%, rgba(155,134,242,.45), rgba(91,67,214,.28) 45%, transparent 75%), radial-gradient(50% 45% at 90% 0%, rgba(91,67,214,.35), transparent 70%)',
          maskImage: 'linear-gradient(180deg, transparent 0%, #000 25%, #000 80%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(180deg, transparent 0%, #000 25%, #000 80%, transparent 100%)',
        }}
      />
      <div
        className={`relative mx-auto max-w-6xl px-6 md:px-10 ${
          large ? '' : 'grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14'
        }`}
      >
        <div>
          <Reveal>
            <p className="mb-4 flex items-center gap-4 text-sm tracking-[0.35em] text-mist uppercase">
              <span className="h-px w-12 bg-mist" />
              Escribime
            </p>
          </Reveal>
          <Reveal delay={100} as="h2">
            <span
              className={`block uppercase leading-[0.95] ${
                large ? 'text-[clamp(3rem,10vw,8.5rem)]' : 'text-[clamp(2rem,5vw,3.5rem)]'
              }`}
            >
              <span className="bg-gradient-to-r from-white via-mist to-lilac bg-clip-text text-transparent">
                Contacto
              </span>
            </span>
          </Reveal>
          <Reveal delay={200}>
            <p
              className={`mt-5 text-white/90 ${
                large ? 'max-w-2xl text-xl leading-relaxed md:text-3xl md:leading-snug' : 'max-w-lg text-lg leading-relaxed'
              }`}
            >
              {COPY}
            </p>
          </Reveal>
        </div>

        <div className={`grid gap-4 ${large ? 'mt-14 md:grid-cols-2 md:gap-6' : ''}`}>
          {links.map((l, i) => (
            <Reveal key={l.key} delay={250 + i * 120}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="block rounded-3xl" aria-label={`${l.label}: ${l.value} (se abre en una pestaña nueva)`}>
                <SpotlightCard>
                  <div className={`flex items-center gap-5 ${large ? 'p-7 md:p-9' : 'p-5'}`}>
                    <span
                      className={`grid shrink-0 place-items-center rounded-full border border-white/40 transition-colors duration-500 group-hover:bg-white group-hover:text-ink ${
                        large ? 'h-16 w-16 md:h-20 md:w-20' : 'h-12 w-12'
                      }`}
                    >
                      <l.Icon aria-hidden className={large ? 'h-8 w-8 md:h-10 md:w-10' : 'h-6 w-6'} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs tracking-[0.3em] text-white/75 uppercase md:text-sm">
                        {l.label}
                      </span>
                      <span
                        className={`font-title mt-1 block break-words ${
                          large ? 'text-2xl md:text-3xl' : 'text-lg md:text-xl'
                        }`}
                      >
                        {l.value}
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden className="shrink-0 opacity-70 transition-[translate,opacity] duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
                  </div>
                </SpotlightCard>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
