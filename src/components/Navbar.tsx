import { useEffect, useState } from 'react'
import { Link, useRouter } from '../lib/router'
import { categories } from '../data/sections'
import { ChevronDown, Close, Menu } from './Icons'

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

  // El contacto está al final de todas las páginas
  const goContact = () => {
    setOpen(false)
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })
  }

  const linkCls =
    'relative text-[15px] tracking-[0.16em] uppercase text-white/85 transition-colors hover:text-white after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-mist after:transition-transform after:duration-500 hover:after:scale-x-100'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open ? 'bg-ink/75 backdrop-blur-xl border-b border-white/10' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
        <Link
          to="/"
          aria-label="Luciano Luna, inicio"
          className="anim-fade group flex items-center gap-3"
          style={{ animationDelay: '.1s' }}
        >
          <span className="font-title grid h-10 w-10 place-items-center rounded-full border border-white/40 text-[15px] transition-all duration-500 group-hover:bg-white group-hover:text-ink">
            LL
          </span>
          <span className="hidden text-[13px] tracking-[0.28em] uppercase text-white/85 sm:block">
            Luciano Luna
          </span>
        </Link>

        <ul className="hidden items-center gap-10 md:flex">
          <li className="anim-fade" style={{ animationDelay: '.25s' }}>
            <Link to="/" className={linkCls}>
              Inicio
            </Link>
          </li>
          {categories.map((c, i) => (
            <li
              key={c.slug}
              className="group/menu anim-fade relative"
              style={{ animationDelay: `${0.35 + i * 0.1}s` }}
            >
              <Link to={`/${c.slug}`} className={`${linkCls} inline-flex items-center gap-1.5`}>
                {c.title}
                <ChevronDown
                  width={14}
                  height={14}
                  className="transition-transform duration-500 group-hover/menu:rotate-180"
                />
              </Link>
              <div className="invisible absolute left-1/2 top-full w-64 -translate-x-1/2 translate-y-2 pt-5 opacity-0 transition-all duration-300 group-focus-within/menu:visible group-focus-within/menu:translate-y-0 group-focus-within/menu:opacity-100 group-hover/menu:visible group-hover/menu:translate-y-0 group-hover/menu:opacity-100">
                <ul className="overflow-hidden rounded-2xl border border-white/15 bg-night/95 p-2 shadow-[0_20px_60px_-10px_rgba(91,67,214,.55)] backdrop-blur-xl">
                  {c.subs.map((s) => (
                    <li key={s.slug}>
                      <Link
                        to={`/${c.slug}/${s.slug}`}
                        className="block rounded-xl px-4 py-3 text-[15px] tracking-wide text-white/85 transition-colors hover:bg-violet/30 hover:text-white"
                      >
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
          <li className="anim-fade" style={{ animationDelay: '.6s' }}>
            <button
              type="button"
              onClick={goContact}
              className={linkCls}
            >
              Contacto
            </button>
          </li>
        </ul>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/30 md:hidden"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-white/10 px-6 pb-8 pt-4 md:hidden">
          <ul className="space-y-1">
            <li>
              <Link to="/" className="block py-3 text-lg tracking-[0.14em] uppercase">
                Inicio
              </Link>
            </li>
            {categories.map((c) => (
              <li key={c.slug} className="border-t border-white/10 py-3">
                <Link to={`/${c.slug}`} className="font-title block py-2 text-xl">
                  {c.title}
                </Link>
                <ul className="mt-1 space-y-1 border-l border-white/20 pl-4">
                  {c.subs.map((s) => (
                    <li key={s.slug}>
                      <Link to={`/${c.slug}/${s.slug}`} className="block py-2 text-base text-white/80">
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
            <li className="border-t border-white/10 py-3">
              <button
                type="button"
                className="py-2 text-lg tracking-[0.14em] uppercase"
                onClick={goContact}
              >
                Contacto
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
