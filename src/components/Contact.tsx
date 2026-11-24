import { Reveal } from './Reveal'
import { SpotlightCard } from './SpotlightCard'
import { ArrowUpRight } from './Icons'

const WhatsApp = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.3-.15-1.263-.465-2.403-1.485-.888-.795-1.484-1.77-1.66-2.07-.174-.3-.019-.465.13-.615.136-.135.301-.345.451-.52.146-.181.194-.301.297-.496.1-.21.049-.375-.025-.524-.075-.15-.672-1.62-.922-2.206-.24-.584-.487-.51-.672-.51-.172-.015-.371-.015-.571-.015-.2 0-.523.074-.797.359-.273.3-1.045 1.02-1.045 2.475s1.07 2.865 1.219 3.075c.149.18 2.095 3.195 5.076 4.483.713.3 1.27.495 1.704.625.714.227 1.365.195 1.88.121.574-.091 1.757-.721 2.006-1.412.255-.69.255-1.29.18-1.412-.075-.12-.27-.195-.57-.345m-5.446 7.443h-.016a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
  </svg>
)

const Instagram = ({ className = '' }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} className={className} aria-hidden>
    <rect x="3" y="3" width="18" height="18" rx="5.2" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
  </svg>
)

const links = [
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    value: '3827 43-0544',
    href: 'https://wa.link/fnl7og',
    Icon: WhatsApp,
  },
  {
    key: 'instagram',
    label: 'Instagram',
    value: '@lucianolun4',
    href: 'https://www.instagram.com/lucianolun4/',
    Icon: Instagram,
  },
]

const COPY = 'Hablemos de tu proyecto y contame lo que soñas para tu marca que yo lo hago realidad'

// Sección de contacto presente en todas las páginas: grande en el inicio, compacta en el resto.
export function Contact({ size = 'compact' }: { size?: 'large' | 'compact' }) {
  const large = size === 'large'
  return (
    <section
      id="contacto"
      className={`relative isolate overflow-hidden ${large ? 'py-28 md:py-40' : 'py-16 md:py-20'}`}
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
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="block" aria-label={`${l.label}: ${l.value}`}>
                <SpotlightCard>
                  <div className={`flex items-center gap-5 ${large ? 'p-7 md:p-9' : 'p-5'}`}>
                    <span
                      className={`grid shrink-0 place-items-center rounded-full border border-white/40 transition-colors duration-500 group-hover:bg-white group-hover:text-ink ${
                        large ? 'h-16 w-16 md:h-20 md:w-20' : 'h-12 w-12'
                      }`}
                    >
                      <l.Icon className={large ? 'h-8 w-8 md:h-10 md:w-10' : 'h-6 w-6'} />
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
                    <ArrowUpRight className="shrink-0 opacity-70 transition-all duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:opacity-100" />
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
