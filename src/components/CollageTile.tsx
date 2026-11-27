import { Link } from '../lib/router'

export type TileLayer = { src?: string; cls: string }

// Casillero 4:5 con collage difuminado que se enfoca al pasar el mouse.
// Arriba la fecha, al centro el nombre grande y abajo el rubro / tipo.
// Se usa en Contenido para Redes (proyectos) y en Fotografía (eventos).
export function CollageTile({
  to,
  layers,
  top,
  title,
  bottom,
}: {
  to: string
  layers: TileLayer[]
  top?: string
  title: string
  bottom?: string
}) {
  return (
    <Link to={to} className="group block rounded-2xl">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/15 bg-night transition-colors duration-500 [container-type:inline-size] group-hover:border-lilac/60 group-focus-visible:border-lilac/60">
        <div
          aria-hidden
          className="absolute inset-0 opacity-60 blur-[7px] saturate-75 transition-[opacity,filter,scale] duration-700 ease-out group-hover:scale-[1.06] group-hover:opacity-100 group-hover:blur-[0px] group-hover:saturate-100 group-focus-visible:scale-[1.06] group-focus-visible:opacity-100 group-focus-visible:blur-[0px] group-focus-visible:saturate-100"
          style={{
            maskImage: 'radial-gradient(ellipse 80% 75% at 50% 50%, #000 45%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 75% at 50% 50%, #000 45%, transparent 100%)',
          }}
        >
          {layers.map((l, i) =>
            l.src ? (
              <img
                key={i}
                src={l.src}
                alt=""
                loading="lazy"
                decoding="async"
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
            {top && (
              <p className="text-[clamp(.7rem,4cqw,1rem)] tracking-[0.3em] text-white uppercase [text-shadow:0_2px_14px_rgba(5,3,12,.9)]">
                {top}
              </p>
            )}
            <h2 className="font-title mt-[3.5cqw] text-[8.4cqw] leading-[1.1] uppercase [-webkit-text-stroke:0.03em_#fff] [text-shadow:0_2px_22px_rgba(5,3,12,.9)] [overflow-wrap:anywhere]">
              {title}
            </h2>
            {bottom && (
              <p className="mt-[4cqw] text-[clamp(.65rem,3.4cqw,.85rem)] tracking-[0.22em] text-white/90 uppercase">
                {bottom}
              </p>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
