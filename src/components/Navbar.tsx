import { useEffect, useState } from 'react'
import { Link, useRouter } from '../lib/router'
import { categories } from '../data/sections'
import { CaretDown, List, X } from '@phosphor-icons/react'

// Fondo de la barra: mismo degradado morado/negro que el resto de la página
const barBg =
  'linear-gradient(90deg, rgba(42,27,120,.55) 0%, rgba(11,7,32,.82) 35%, rgba(5,3,12,.85) 65%, rgba(42,27,120,.5) 100%)'
const panelBg =
  'radial-gradient(120% 80% at 0% 0%, rgba(91,67,214,.35), transparent 60%), linear-gradient(180deg, rgba(11,7,32,.97), rgba(5,3,12,.97))'

export function Navbar() {
  const { path } = useRouter()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [path])

  // Esc cierra el menú del celular
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // El contacto está al final de todas las páginas
  const goContact = () => {
    setOpen(false)
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })
  }

  const isActive = (to: string) => (to === '/' ? path === '/' : path === to || path.startsWith(`${to}/`))
  // Fotografía (menuDirect) va directo a su página, sin desplegar los eventos
  const subsOf = (c: (typeof categories)[number]) => (c.menuDirect ? [] : c.subs)

  // Enlaces: texto Creato Display en mayúsculas, blanco; al pasar el mouse o en la página actual, lila con subrayado
  const linkCls = (active: boolean) =>
    `font-body relative text-[15px] tracking-[0.16em] uppercase transition-colors duration-300 hover:text-mist after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:bg-mist after:transition-transform after:duration-500 hover:after:scale-x-100 ${
      active ? 'text-mist after:scale-x-100' : 'text-white/85 after:scale-x-0'
    }`

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[border-color,backdrop-filter] duration-500 ${
        // en celular un desenfoque más chico (se recalcula en cada cuadro al hacer scroll); la barra ya es casi opaca
        scrolled || open ? 'border-white/10 backdrop-blur-sm md:backdrop-blur-xl' : 'border-transparent'
      }`}
      style={{ background: scrolled || open ? barBg : 'transparent' }}
    >
      <nav aria-label="Principal" className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
        <Link
          to="/"
          aria-label="Luciano Luna, inicio"
          className="anim-fade group flex items-center gap-3"
          style={{ animationDelay: '.1s' }}
        >
          <span className="font-title grid h-10 w-10 place-items-center rounded-full border border-white/40 text-[15px] transition-colors duration-500 group-hover:border-mist group-hover:bg-white group-hover:text-ink">
            LL
          </span>
          <span className="font-body hidden text-[13px] tracking-[0.28em] text-white/85 uppercase transition-colors duration-300 group-hover:text-mist sm:block">
            Luciano Luna
          </span>
        </Link>

        <ul className="hidden items-center gap-10 md:flex">
          <li className="anim-fade" style={{ animationDelay: '.25s' }}>
            <Link to="/" className={linkCls(isActive('/'))}>
              Inicio
            </Link>
          </li>
          {categories.map((c, i) => {
            const subs = subsOf(c)
            return (
              <li
                key={c.slug}
                className="group/menu anim-fade relative"
                style={{ animationDelay: `${0.35 + i * 0.1}s` }}
              >
                <Link to={`/${c.slug}`} className={`${linkCls(isActive(`/${c.slug}`))} inline-flex items-center gap-1.5`}>
                  {c.title}
                  {subs.length > 0 && (
                    <CaretDown size={14} className="transition-transform duration-500 group-hover/menu:rotate-180" />
                  )}
                </Link>
                {subs.length > 0 && (
                  <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 translate-y-2 pt-5 opacity-0 transition-[opacity,translate,visibility] duration-300 group-focus-within/menu:visible group-focus-within/menu:translate-y-0 group-focus-within/menu:opacity-100 group-hover/menu:visible group-hover/menu:translate-y-0 group-hover/menu:opacity-100">
                    <ul
                      className="overflow-hidden rounded-2xl border border-white/15 p-2 shadow-[0_20px_60px_-10px_rgba(91,67,214,.55)] backdrop-blur-xl"
                      style={{ background: panelBg }}
                    >
                      {subs.map((s) => {
                        const active = isActive(`/${c.slug}/${s.slug}`)
                        return (
                          <li key={s.slug}>
                            <Link
                              to={`/${c.slug}/${s.slug}`}
                              className={`font-body block rounded-xl px-4 py-3 text-[15px] tracking-wide transition-colors hover:bg-violet/25 hover:text-mist ${
                                active ? 'bg-violet/20 text-mist' : 'text-white/85'
                              }`}
                            >
                              {s.title}
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )}
              </li>
            )
          })}
          <li className="anim-fade" style={{ animationDelay: '.7s' }}>
            <button type="button" onClick={goContact} className={linkCls(false)}>
              Contacto
            </button>
          </li>
        </ul>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/30 transition-colors duration-300 hover:border-mist hover:text-mist md:hidden"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="menu-movil"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X /> : <List />}
        </button>
      </nav>

      {open && (
        <div
          id="menu-movil"
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain border-t border-white/10 px-6 pb-8 pt-4 md:hidden"
          style={{ background: panelBg }}
        >
          {/* Títulos con Walkway Black, secciones con Creato Display (igual que en la página) */}
          <ul className="space-y-1">
            <li>
              <Link
                to="/"
                className={`font-title block py-3 text-xl transition-colors ${isActive('/') ? 'text-mist' : 'text-white'}`}
              >
                Inicio
              </Link>
            </li>
            {categories.map((c) => {
              const subs = subsOf(c)
              return (
                <li key={c.slug} className="border-t border-white/10 py-3">
                  <Link
                    to={`/${c.slug}`}
                    className={`font-title block py-2 text-xl transition-colors ${
                      isActive(`/${c.slug}`) ? 'text-mist' : 'text-white'
                    }`}
                  >
                    {c.title}
                  </Link>
                  {subs.length > 0 && (
                    <ul className="mt-1 space-y-1 border-l border-lilac/30 pl-4">
                      {subs.map((s) => (
                        <li key={s.slug}>
                          <Link
                            to={`/${c.slug}/${s.slug}`}
                            className={`font-body block py-2 text-base transition-colors ${
                              isActive(`/${c.slug}/${s.slug}`) ? 'text-mist' : 'text-white/80'
                            }`}
                          >
                            {s.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
            <li className="border-t border-white/10 py-3">
              <button type="button" className="font-title py-2 text-xl text-white" onClick={goContact}>
                Contacto
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
