import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { AnchorHTMLAttributes, ReactNode } from 'react'

// Router mínimo basado en hash: funciona en cualquier hosting estático.
function readPath() {
  const raw = window.location.hash.replace(/^#/, '')
  const path = raw.startsWith('/') ? raw : '/'
  return path.length > 1 ? path.replace(/\/$/, '') : path
}

type RouterValue = {
  path: string
  navigate: (to: string, opts?: { scrollTo?: string }) => void
}

const RouterContext = createContext<RouterValue>({ path: '/', navigate: () => {} })

export function Router({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(readPath)

  useEffect(() => {
    const onChange = () => setPath(readPath())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  // Cada cambio de página vuelve arriba (salvo que se pida un ancla).
  useEffect(() => {
    const target = sessionStorage.getItem('scrollTo')
    sessionStorage.removeItem('scrollTo')
    if (target) {
      requestAnimationFrame(() => {
        document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' })
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [path])

  const navigate = useCallback<RouterValue['navigate']>((to, opts) => {
    if (opts?.scrollTo) {
      if (readPath() === to) {
        document.getElementById(opts.scrollTo)?.scrollIntoView({ behavior: 'smooth' })
        return
      }
      sessionStorage.setItem('scrollTo', opts.scrollTo)
    }
    window.location.hash = to
  }, [])

  const value = useMemo(() => ({ path, navigate }), [path, navigate])
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export const useRouter = () => useContext(RouterContext)

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string
  scrollTo?: string
}

export function Link({ to, scrollTo, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter()
  return (
    <a
      href={`#${to}`}
      onClick={(e) => {
        onClick?.(e)
        if (e.defaultPrevented) return
        e.preventDefault()
        navigate(to, { scrollTo })
      }}
      {...rest}
    >
      {children}
    </a>
  )
}
