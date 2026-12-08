import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ElementType, ReactNode } from 'react'

// `threshold` = fracción de la ventana (desde abajo) que el elemento debe superar para aparecer.
// Se mide contra la ventana y no contra el alto del elemento, así los bloques muy altos
// (collages, carruseles) también aparecen a tiempo en pantallas chicas.
export function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { threshold: 0, rootMargin: `0px 0px -${Math.round(threshold * 50)}% 0px` },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [threshold])
  return [ref, inView] as const
}

type RevealProps = {
  children: ReactNode
  delay?: number
  as?: ElementType
  className?: string
}

// Entrada sutil al hacer scroll: fundido + leve desplazamiento.
export function Reveal({ children, delay = 0, as: Tag = 'div', className = '' }: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>(0.16)
  // Mientras aparece, el bloque va en su propia capa de la GPU (el fundido y el desenfoque no se
  // redibujan en cada cuadro); al terminar se libera la capa para no gastar memoria en el celular.
  const [done, setDone] = useState(false)
  useEffect(() => {
    if (!inView) return
    const t = window.setTimeout(() => setDone(true), delay + 1200)
    return () => window.clearTimeout(t)
  }, [inView, delay])
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-in' : ''} ${done ? 'reveal-done' : ''} ${className}`}
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
