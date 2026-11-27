import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { CSSProperties, PointerEvent } from 'react'
import { Reveal } from '../components/Reveal'
import { ArrowLeft, ArrowRight, X } from '@phosphor-icons/react'
import { PageHeader } from './Category'
import type { Category, Project, SubCategory } from '../data/sections'

function LogoPanel({
  src,
  label,
  alt,
  delay,
  tone,
}: {
  src: string
  label: string
  alt: string
  delay: number
  tone?: 'light'
}) {
  return (
    <Reveal delay={delay}>
      <figure className="group relative overflow-hidden rounded-3xl border border-white/15 bg-night/70">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              tone === 'light'
                ? 'linear-gradient(160deg, #f4f0ff 0%, #d9ccff 55%, #b7a6f5 100%)'
                : 'radial-gradient(70% 70% at 50% 55%, rgba(139,115,245,.45), rgba(42,27,120,.25) 55%, transparent 80%)',
          }}
        />
        <div className="relative grid min-h-[320px] place-items-center p-8 md:min-h-[520px] md:p-14">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="w-full max-w-[640px] drop-shadow-[0_24px_36px_rgba(5,3,12,.45)] transition-transform duration-700 ease-out group-hover:-rotate-2 group-hover:scale-[1.04]"
          />
        </div>
        <figcaption
          className={`relative border-t px-8 py-5 text-sm tracking-[0.25em] uppercase ${
            tone === 'light' ? 'border-ink/15 text-ink' : 'border-white/10 text-white/85'
          }`}
        >
          {label}
        </figcaption>
      </figure>
    </Reveal>
  )
}

function VideoPanel({
  src,
  poster,
  label,
  wide,
}: {
  src: string
  poster: string
  label: string
  wide?: boolean
}) {
  return (
    <Reveal delay={120} className={wide ? 'lg:col-span-2' : 'h-full'}>
      <figure className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/15 bg-night/70">
        <div className="relative grid flex-1 place-items-center p-3 md:p-4">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(70% 70% at 50% 55%, rgba(139,115,245,.4), transparent 80%)',
            }}
          />
          <video
            className="relative aspect-video w-full rounded-2xl bg-ink object-cover shadow-[0_30px_60px_-20px_rgba(5,3,12,.8)]"
            src={src}
            poster={poster}
            // con "reducir movimiento" activado el video no arranca solo
            autoPlay={!window.matchMedia('(prefers-reduced-motion: reduce)').matches}
            muted
            loop
            playsInline
            controls
            preload="metadata"
          />
        </div>
        <figcaption className="relative border-t border-white/10 px-8 py-5 text-sm tracking-[0.25em] text-white/85 uppercase">
          {label}
        </figcaption>
      </figure>
    </Reveal>
  )
}

// Celular inclinado en 3D con el manual descendiendo suavemente por la pantalla.
export function PhoneManual({
  src,
  alt,
  travel,
  images,
  className = 'w-[min(78vw,290px)] md:w-[320px]',
  tilt = -16,
  screen,
}: {
  src?: string
  alt?: string
  travel: number
  // Varias piezas apiladas dentro de la pantalla (se desplazan en bucle)
  images?: { src: string; alt: string }[]
  className?: string
  tilt?: number
  // Contenido propio de la pantalla (p. ej. interfaz de historia)
  screen?: React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--px', String(((e.clientX - r.left) / r.width - 0.5) * 2))
    el.style.setProperty('--py', String(((e.clientY - r.top) / r.height - 0.5) * 2))
  }
  const onLeave = () => {
    ref.current?.style.setProperty('--px', '0')
    ref.current?.style.setProperty('--py', '0')
  }
  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`relative mx-auto ${className}`}
      style={{ perspective: '1600px', '--px': 0, '--py': 0 } as CSSProperties}
    >
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 h-[90%] w-[170%] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(closest-side, rgba(139,115,245,.55), transparent 75%)' }}
      />
      <div
        className="relative"
        style={{
          transformStyle: 'preserve-3d',
          transform:
            `rotateY(calc(${tilt}deg + var(--px) * 6deg)) rotateX(calc(7deg - var(--py) * 5deg)) rotateZ(${tilt < 0 ? 2 : -2}deg)`,
          transition: 'transform .6s cubic-bezier(.22,1,.36,1)',
        }}
      >
        <div
          className="relative aspect-[9/19.2] rounded-[2.6rem] border border-white/25 bg-ink p-[9px]"
          style={{
            boxShadow:
              '-18px 26px 60px rgba(5,3,12,.75), -3px 3px 0 #1b1440, -6px 6px 0 #130d30, 0 0 0 1px rgba(255,255,255,.05) inset',
            animation: 'float 8s ease-in-out infinite',
          }}
        >
          <div className={`relative h-full overflow-hidden rounded-[2.1rem] ${screen ? 'bg-ink' : 'bg-[#ecebd9]'}`}>
            {screen ? (
              screen
            ) : images ? (
              <div
                className="flex flex-col"
                style={
                  {
                    '--travel': travel,
                    animation: 'manual-scroll 14s cubic-bezier(.65,0,.35,1) infinite',
                  } as CSSProperties
                }
              >
                {images.map((im) => (
                  <img key={im.src} src={im.src} alt={im.alt} className="block w-full" style={{ aspectRatio: 9 / 16 }} />
                ))}
              </div>
            ) : (
              <img
                src={src}
                alt={alt}
                className="block w-full"
                style={
                  {
                    '--travel': travel,
                    animation: 'manual-scroll 16s cubic-bezier(.65,0,.35,1) infinite',
                  } as CSSProperties
                }
              />
            )}
            {/* reflejo de cristal */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ background: 'linear-gradient(115deg, rgba(255,255,255,.16) 0%, transparent 35%)' }}
            />
            <span className="absolute left-1/2 top-2 h-5 w-20 -translate-x-1/2 rounded-full bg-ink" />
          </div>
        </div>
      </div>
    </div>
  )
}

type PieceData = { src: string; alt: string; ratio?: number }
type CollageRows = (number | number[])[][]

// Pieza vertical completa: nunca se recorta, conserva su proporción original. Al hacer clic se abre.
export function Piece({
  src,
  alt,
  ratio = 0.8,
  onOpen,
  radius = 'rounded-2xl',
}: PieceData & { onOpen: () => void; radius?: string }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Ampliar: ${alt}`}
      className={`group block w-full cursor-zoom-in overflow-hidden ${radius} border border-white/10 bg-night text-left transition-[translate,box-shadow] duration-500 ease-out hover:-translate-y-1 hover:shadow-[0_24px_50px_-12px_rgba(139,115,245,.45)]`}
    >
      <img src={src} alt={alt} loading="lazy" className="block h-auto w-full" style={{ aspectRatio: ratio }} />
    </button>
  )
}

// Visor: la pieza se adelanta suavemente y el fondo se desenfoca apenas.
export function Lightbox({ pieces, index, onClose, onChange }: { pieces: PieceData[]; index: number; onClose: () => void; onChange: (i: number) => void }) {
  const go = useCallback(
    (d: number) => onChange((index + d + pieces.length) % pieces.length),
    [index, pieces.length, onChange],
  )
  const boxRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
      // el foco queda dentro del visor mientras está abierto
      if (e.key === 'Tab' && boxRef.current) {
        const els = [...boxRef.current.querySelectorAll<HTMLElement>('button')]
        const i = els.indexOf(document.activeElement as HTMLElement)
        if (e.shiftKey && i <= 0) {
          e.preventDefault()
          els[els.length - 1]?.focus()
        } else if (!e.shiftKey && i === els.length - 1) {
          e.preventDefault()
          els[0]?.focus()
        }
      }
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [go, onClose])

  // Al abrir, el foco pasa al botón de cerrar; al cerrar, vuelve a la pieza que se abrió
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    closeRef.current?.focus({ preventScroll: true })
    return () => opener?.focus({ preventScroll: true })
  }, [])

  // Deslizar con el dedo para pasar de pieza en celular
  const touch = useRef<{ x: number; y: number } | null>(null)
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0]
    touch.current = { x: t.clientX, y: t.clientY }
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    const s = touch.current
    touch.current = null
    if (!s) return
    const t = e.changedTouches[0]
    const dx = t.clientX - s.x
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(t.clientY - s.y)) go(dx < 0 ? 1 : -1)
  }

  const piece = pieces[index]
  const nav = 'absolute top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-ink/50 text-white transition-colors hover:bg-white hover:text-ink'
  // Portal al <body>: el visor siempre cubre la ventana, aunque esté dentro de un bloque animado
  return createPortal(
    <div
      ref={boxRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${piece.alt} (${index + 1} de ${pieces.length})`}
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="fixed inset-0 z-[90] grid place-items-center overscroll-contain bg-ink/60 p-4 [animation:lightbox-bg_.5s_ease_forwards] [backdrop-filter:blur(3px)]"
    >
      <img
        key={piece.src}
        src={piece.src}
        alt={piece.alt}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[88vh] w-auto max-w-[min(92vw,640px)] rounded-2xl object-contain shadow-[0_40px_90px_-20px_rgba(91,67,214,.55)] [animation:lightbox-img_.6s_cubic-bezier(.22,1,.36,1)_both]"
      />
      <button ref={closeRef} type="button" aria-label="Cerrar" onClick={onClose} className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/30 bg-ink/50 text-white transition-colors hover:bg-white hover:text-ink md:right-8 md:top-8">
        <X />
      </button>
      <button type="button" aria-label="Anterior" onClick={(e) => { e.stopPropagation(); go(-1) }} className={`${nav} left-3 md:left-8`}>
        <ArrowLeft />
      </button>
      <button type="button" aria-label="Siguiente" onClick={(e) => { e.stopPropagation(); go(1) }} className={`${nav} right-3 md:right-8`}>
        <ArrowRight />
      </button>
    </div>,
    document.body,
  )
}

// Bloque completo: calcula en píxeles el tamaño de cada pieza para que todas encajen
// sin huecos y sin recortes (cada pieza conserva su proporción).
function BlockCollage({
  pieces,
  rows,
  render,
}: {
  pieces: PieceData[]
  rows: CollageRows
  render: (i: number) => React.ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [W, setW] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setW(e.contentRect.width))
    ro.observe(el)
    setW(el.getBoundingClientRect().width)
    return () => ro.disconnect()
  }, [])

  const g = 24
  const ratio = (i: number) => pieces[i].ratio ?? 0.8
  // aspecto de una columna apilada = 1 / suma(1 / ratio)
  const stackRatio = (ids: number[]) => 1 / ids.reduce((a, i) => a + 1 / ratio(i), 0)

  return (
    <div ref={ref} className="w-full">
      {W > 0 &&
        rows.map((row, r) => {
          const singles = row.filter((x): x is number => typeof x === 'number')
          const stacks = row.filter((x): x is number[] => Array.isArray(x))
          const sumSingles = singles.reduce((a, i) => a + ratio(i), 0)
          const sumStacks = stacks.reduce((a, ids) => a + stackRatio(ids), 0)
          const extra = stacks.reduce((a, ids) => a + (ids.length - 1) * g * stackRatio(ids), 0)
          const h = (W - (row.length - 1) * g + extra) / (sumSingles + sumStacks)
          return (
            <div key={r} className="flex items-start" style={{ gap: g, marginTop: r ? g : 0 }}>
              {row.map((item, k) =>
                typeof item === 'number' ? (
                  <div key={k} style={{ width: ratio(item) * h }}>
                    {render(item)}
                  </div>
                ) : (
                  <div key={k} className="flex flex-col" style={{ width: (h - (item.length - 1) * g) * stackRatio(item), gap: g }}>
                    {item.map((i) => (
                      <div key={i}>{render(i)}</div>
                    ))}
                  </div>
                ),
              )}
            </div>
          )
        })}
    </div>
  )
}

// Collage vertical: piezas grandes y chicas combinadas, todas sin recortar.
function Collage({ pieces, rows }: { pieces: PieceData[]; rows?: CollageRows }) {
  const [open, setOpen] = useState<number | null>(null)
  const close = useCallback(() => setOpen(null), [])
  // Función de render (no componente) para que abrir el visor no reinicie las animaciones.
  const P = (i: number, delay = 0, className?: string) => (
    <Reveal key={i} delay={delay} className={className}>
      <Piece {...pieces[i]} onOpen={() => setOpen(i)} />
    </Reveal>
  )
  const viewer = open !== null && <Lightbox pieces={pieces} index={open} onClose={close} onChange={setOpen} />
  if (rows) {
    return (
      <>
        <div className="hidden md:block">
          <BlockCollage pieces={pieces} rows={rows} render={(i) => P(i)} />
        </div>
        <div className="grid grid-cols-2 items-start gap-4 md:hidden">{pieces.map((_, i) => P(i))}</div>
        {viewer}
      </>
    )
  }
  if (pieces.length !== 10) {
    return (
      <>
        <div className="grid grid-cols-2 items-start gap-4 md:grid-cols-4 md:gap-6">
          {pieces.map((_, i) => P(i))}
        </div>
        {viewer}
      </>
    )
  }
  // La separación interna (30px = 1.25 x 24px) iguala la altura de la columna doble con la pieza grande.
  const stack = 'contents md:flex md:flex-col md:gap-[30px] md:col-span-4'
  return (
    <>
      <div className="grid grid-cols-2 items-start gap-4 md:grid-cols-12 md:gap-6">
        {P(0, 0, "col-span-2 md:col-span-8")}
        <div className={stack}>
          {P(1, 80)}
          {P(2, 160)}
        </div>
        <div className={stack}>
          {P(3)}
          {P(4, 80)}
        </div>
        {P(5, 120, "col-span-2 md:col-span-8")}
        {[6, 7, 8, 9].map((i, k) => P(i, k * 80, 'md:col-span-3'))}
      </div>
      {viewer}
    </>
  )
}

export default function ProjectPage({
  category,
  sub,
  project,
}: {
  category: Category
  sub: SubCategory
  project: Project
}) {
  if (project.pieces) {
    return (
      <>
        <PageHeader
          eyebrow={`${project.year ?? ''} · ${sub.title}`}
          title={project.client}
          blurb={project.industry}
          back={{ to: `/${category.slug}/${sub.slug}`, label: sub.title }}
        />
        <section className="relative bg-ink pb-32 pt-10">
          <div className="mx-auto max-w-7xl px-6 md:px-10">
            <Collage pieces={project.pieces} rows={project.collageRows} />
          </div>
        </section>
      </>
    )
  }
  const logos = project.logos ?? []
  const manual = project.manual!

  return (
    <>
      <PageHeader
        eyebrow={`Cliente · ${sub.title}`}
        title={project.client}
        blurb={project.industry}
        back={{ to: `/${category.slug}/${sub.slug}`, label: sub.title }}
      />

      <section className="relative bg-ink pb-24 pt-10">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-6 lg:grid-cols-2">
            {logos.map((l, i) => (
              <LogoPanel key={l.label} {...l} delay={i * 120} />
            ))}
            {project.video && <VideoPanel {...project.video} wide={logos.length > 1} />}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden pb-32 pt-10 md:pt-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(70% 50% at 70% 50%, rgba(91,67,214,.4), transparent 70%)',
            maskImage: 'linear-gradient(180deg, transparent, #000 20%, #000 80%, transparent)',
            WebkitMaskImage: 'linear-gradient(180deg, transparent, #000 20%, #000 80%, transparent)',
          }}
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 md:px-10 lg:grid-cols-2">
          <Reveal>
            <p className="mb-5 flex items-center gap-4 text-sm tracking-[0.35em] text-mist uppercase">
              <span className="h-px w-12 bg-mist" />
              Identidad
            </p>
            <h2 className="text-[clamp(2.4rem,6vw,5rem)] leading-[1.04] uppercase">
              Manual de
              <br />
              identidad
            </h2>
            <p className="mt-6 max-w-md text-xl leading-relaxed text-white/90">
              Tipografías, paleta de color y aplicaciones de marca reunidas en un único manual para
              mantener la identidad de {project.client} coherente en cada pieza.
            </p>
          </Reveal>
          <Reveal delay={150}>
            <PhoneManual {...manual} />
          </Reveal>
        </div>
      </section>
    </>
  )
}
