import type { CSSProperties } from 'react'
import nombre from '../assets/img/logo-nombre.png'
import franja from '../assets/img/logo-franja.png'

// El logotipo está separado en dos imágenes (recortes de logo.png, 1420x297):
// - logo-nombre.png (1420x180): "Luciano Luna"
// - logo-franja.png (1420x117): "Diseño gráfico y producción audiovisual"
// Así cada parte se puede desenfocar libremente sin bordes ni líneas raras.
// Aparición en dos tiempos, con el mismo movimiento suave y desenfoque sutil:
// 1) el nombre sube desde abajo y se enfoca;
// 2) cuando termina, la franja baja desde arriba y se enfoca.

// Duración de la aparición del nombre; la franja empieza cuando termina
export const NAME_MS = 1050

export function LogoReveal({
  alt,
  nameDelay = 0,
  barDelay = nameDelay + NAME_MS - 150,
  className = '',
  style,
  priority,
}: {
  alt: string
  nameDelay?: number
  barDelay?: number
  className?: string
  style?: CSSProperties
  priority?: boolean
}) {
  return (
    <div role={alt ? 'img' : undefined} aria-label={alt || undefined} className={className} style={style}>
      <img
        src={nombre}
        alt=""
        width={1420}
        height={180}
        fetchPriority={priority ? 'high' : undefined}
        className="block h-auto w-full"
        style={{ animation: `logo-name ${NAME_MS}ms ${nameDelay}ms cubic-bezier(.3,0,.2,1) both` }}
      />
      <img
        src={franja}
        alt=""
        width={1420}
        height={117}
        className="block h-auto w-full"
        style={{ animation: `logo-bar 900ms ${barDelay}ms cubic-bezier(.3,0,.2,1) both` }}
      />
    </div>
  )
}
