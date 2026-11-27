import { Link } from '../lib/router'
import { categories } from '../data/sections'

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-32"
        style={{ background: 'linear-gradient(180deg, rgba(11,7,32,.6), transparent)' }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-1/2 left-1/2 h-full w-[80%] -translate-x-1/2 rounded-full blur-3xl"
        style={{ background: 'radial-gradient(closest-side, rgba(91,67,214,.45), transparent 75%)' }}
      />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-6 py-14 md:flex-row md:items-end md:justify-between md:px-10">
        <div>
          <p className="font-title text-3xl md:text-4xl">Luciano Luna</p>
          <p className="mt-2 text-base tracking-[0.2em] text-white/75 uppercase">
            Diseño gráfico y producción audiovisual
          </p>
        </div>
        <nav aria-label="Secciones">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-[15px] tracking-[0.14em] text-white/85 uppercase">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link to={`/${c.slug}`} className="transition-colors hover:text-mist">
                  {c.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="relative border-t border-white/10 py-5 text-center text-sm tracking-[0.2em] text-white/60 uppercase">
        © {new Date().getFullYear()} Luciano Luna
      </div>
    </footer>
  )
}
