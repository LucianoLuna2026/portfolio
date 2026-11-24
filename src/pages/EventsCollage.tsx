import { useCallback, useState } from 'react'
import type { CSSProperties } from 'react'
import { Reveal } from '../components/Reveal'
import { Close } from '../components/Icons'
import { Lightbox, PhoneManual, Piece } from './ProjectPage'

type P = { src: string; alt: string }

// Posiciones del collage en escritorio (% del lienzo): el celular va al centro y los flyers 9:16 completos
// lo rodean sin que ninguno quede tapado. Ligera inclinación para que se sientan dispersos.
const layout = [
  { x: 0, y: 0, w: 17, r: -2.5, z: 1 },
  { x: 18.5, y: 27, w: 17, r: 2, z: 1 },
  { x: 0, y: 57, w: 17, r: 2, z: 1 },
  { x: 83, y: 6, w: 17, r: 2.5, z: 1 },
  { x: 64.5, y: 33, w: 17, r: -2, z: 1 },
  { x: 83, y: 58, w: 17, r: -2.5, z: 1 },
]

const Heart = ({ className = '', style }: { className?: string; style?: CSSProperties }) => (
  <svg viewBox="0 0 24 24" strokeWidth={1.8} strokeLinejoin="round" className={className} style={style}>
    <path d="M12 20.5s-7.5-4.6-9.2-9.3C1.6 7.8 3.6 4.5 7 4.5c2 0 3.7 1.1 5 3 1.3-1.9 3-3 5-3 3.4 0 5.4 3.3 4.2 6.7-1.7 4.7-9.2 9.3-9.2 9.3Z" />
  </svg>
)

const Send = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" className="h-[1.1em] w-[1.1em]">
    <path d="m21 3-9.5 18-2.2-7.8L2 11l19-8ZM21 3 9.3 13.2" />
  </svg>
)

// Interfaz de historia de Instagram con animación de "me gusta".
function StoryScreen({ piece }: { piece: P }) {
  return (
    <div className="relative flex h-full flex-col bg-ink text-white [container-type:inline-size]">
      {/* cabecera */}
      <div className="px-[4cqw] pb-[2cqw] pt-[9cqw]">
        <div className="h-[0.9cqw] overflow-hidden rounded-full bg-white/30">
          <div
            className="h-full origin-left rounded-full bg-white"
            style={{ animation: 'story-progress 6s linear infinite' }}
          />
        </div>
        <div className="mt-[2.5cqw] flex items-center gap-[2.5cqw]">
          <span className="grid h-[8cqw] w-[8cqw] shrink-0 place-items-center rounded-full bg-gradient-to-tr from-[#ffc83d] via-[#ff3b6b] to-[#8a3ffc] p-[0.6cqw]">
            <span className="font-title grid h-full w-full place-items-center rounded-full bg-ink text-[2.8cqw]">LL</span>
          </span>
          <span className="text-[3.6cqw] font-bold leading-none">Luciano Luna</span>
          <span className="text-[3cqw] text-white/70">Ahora</span>
          <Close width={14} height={14} className="ml-auto shrink-0 text-white" />
        </div>
      </div>

      {/* historia 9:16 */}
      <div className="relative">
        <img src={piece.src} alt={piece.alt} className="block w-full" style={{ aspectRatio: 9 / 16 }} />
        {/* corazón grande al dar "me gusta" */}
        <Heart
          className="absolute left-1/2 top-1/2 h-[30cqw] w-[30cqw] -ml-[15cqw] -mt-[15cqw] opacity-0 drop-shadow-[0_6px_20px_rgba(255,59,107,.6)]"
          style={{ fill: '#ff3b6b', stroke: '#ff3b6b', animation: 'heart-burst 6s ease-out infinite' }}
        />
      </div>

      {/* barra inferior */}
      <div className="relative mt-auto flex items-center gap-[3cqw] px-[4cqw] pb-[3.5cqw] pt-[2cqw]">
        <div className="flex h-[10cqw] flex-1 items-center rounded-full border border-white/50 px-[4cqw] text-[3.4cqw] text-white/80">
          Enviar mensaje
        </div>
        <span className="relative grid h-[10cqw] w-[10cqw] place-items-center">
          {[
            { dx: '-14px', d: '0s' },
            { dx: '10px', d: '0.12s' },
            { dx: '-2px', d: '0.24s' },
          ].map((h, i) => (
            <Heart
              key={i}
              className="absolute bottom-[2cqw] h-[4cqw] w-[4cqw] opacity-0"
              style={
                {
                  fill: '#ff3b6b',
                  stroke: '#ff3b6b',
                  '--dx': h.dx,
                  animation: 'heart-float 6s ease-out infinite',
                  animationDelay: h.d,
                } as CSSProperties
              }
            />
          ))}
          <Heart className="h-[7cqw] w-[7cqw]" style={{ fill: 'transparent', stroke: '#fff', animation: 'heart-icon 6s ease-out infinite' }} />
        </span>
        <span className="grid h-[10cqw] w-[8cqw] place-items-center text-[6.5cqw]">
          <Send />
        </span>
      </div>
    </div>
  )
}

// Collage disperso de flyers con un celular 3D (historia de Instagram) superpuesto.
export function EventsCollage({ pieces, phone }: { pieces: P[]; phone: number[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const flat = pieces.map((_, i) => i).filter((i) => !phone.includes(i))
  const story = pieces[phone[0]]
  const radius = 'rounded-[5px]'

  return (
    <>
      {/* Escritorio: celular al centro, flyers alrededor sin tapar ninguno, brillo morado de fondo */}
      <div className="relative hidden md:block" style={{ aspectRatio: '1.22' }}>
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-[12%] -inset-y-[8%]"
          style={{
            background:
              'radial-gradient(34% 48% at 50% 50%, rgba(139,115,245,.65), transparent 72%), radial-gradient(30% 40% at 12% 70%, rgba(91,67,214,.4), transparent 70%), radial-gradient(30% 40% at 90% 30%, rgba(91,67,214,.4), transparent 70%)',
            filter: 'blur(30px)',
          }}
        />
        {flat.map((idx, k) => {
          const l = layout[k]
          return (
            <div
              key={idx}
              className="absolute"
              style={{ left: `${l.x}%`, top: `${l.y}%`, width: `${l.w}%`, zIndex: l.z, transform: `rotate(${l.r}deg)` }}
            >
              <Reveal delay={k * 90}>
                <Piece {...pieces[idx]} ratio={9 / 16} radius={radius} onOpen={() => setOpen(idx)} />
              </Reveal>
            </div>
          )
        })}
        <div className="absolute z-10" style={{ left: '39%', top: '21%', width: '22%' }}>
          <Reveal delay={500}>
            <PhoneManual screen={<StoryScreen piece={story} />} travel={0} className="w-full" tilt={-16} />
          </Reveal>
        </div>
      </div>

      {/* Celular: grilla simple + celular debajo */}
      <div className="md:hidden">
        <div className="grid grid-cols-2 items-start gap-4">
          {flat.map((idx, k) => (
            <Reveal key={idx} delay={k * 60}>
              <Piece {...pieces[idx]} ratio={9 / 16} radius={radius} onOpen={() => setOpen(idx)} />
            </Reveal>
          ))}
        </div>
        <div className="mt-12">
          <PhoneManual screen={<StoryScreen piece={story} />} travel={0} className="w-[min(70vw,260px)]" tilt={-12} />
        </div>
      </div>

      {open !== null && <Lightbox pieces={pieces} index={open} onClose={close} onChange={setOpen} />}
    </>
  )
}
