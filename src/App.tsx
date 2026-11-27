import { useEffect } from 'react'
import { IconContext } from '@phosphor-icons/react'
import { Router, useRouter } from './lib/router'
import { Navbar } from './components/Navbar'
import { Intro } from './components/Intro'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { findCategory } from './data/sections'
import Home from './pages/Home'
import CategoryPage from './pages/Category'
import ProjectPage from './pages/ProjectPage'
import SubCategoryPage from './pages/SubCategory'

const SITE = 'Luciano Luna'
const HOME_TITLE = `${SITE} | Diseño gráfico, edición de video y fotografía`

function Routes() {
  const { path } = useRouter()
  const [, catSlug, subSlug, projSlug] = path.split('/')
  const category = catSlug ? findCategory(catSlug) : undefined
  const sub = category?.subs.find((s) => s.slug === subSlug)

  const project = sub?.projects?.find((x) => x.slug === projSlug)

  let page = <Home />
  let title = HOME_TITLE
  if (category && sub && project) {
    page = <ProjectPage category={category} sub={sub} project={project} />
    title = `${project.client} · ${sub.title} | ${SITE}`
  } else if (category && sub) {
    page = <SubCategoryPage category={category} sub={sub} />
    title = `${sub.title} · ${category.title} | ${SITE}`
  } else if (category && !subSlug) {
    page = <CategoryPage category={category} />
    title = `${category.title} | ${SITE}`
  }

  // Título de la pestaña según la página (al compartir o guardar en favoritos se ve qué sección es)
  useEffect(() => {
    document.title = title
  }, [title])

  return (
    <main id="contenido" tabIndex={-1} key={path} className="anim-fade outline-none" style={{ animationDuration: '.6s' }}>
      {page}
      {/* Contacto en toda la web: grande en el inicio, compacto en las demás páginas */}
      <Contact size={path === '/' ? 'large' : 'compact'} />
    </main>
  )
}

// Enlace para saltar el menú con el teclado: invisible hasta que recibe el foco.
function SkipLink() {
  const { path } = useRouter()
  return (
    <a
      href={`#${path}`}
      onClick={(e) => {
        e.preventDefault()
        const main = document.getElementById('contenido')
        main?.focus({ preventScroll: true })
        main?.scrollIntoView()
      }}
      className="fixed left-4 top-4 z-[110] -translate-y-[200%] rounded-full border border-mist bg-ink px-5 py-3 text-sm tracking-[0.2em] text-white uppercase transition-transform focus-visible:translate-y-0"
    >
      Saltar al contenido
    </a>
  )
}

export default function App() {
  return (
    // Tamaño por defecto de los íconos Phosphor (antes 18px en los SVG propios)
    <IconContext.Provider value={{ size: 18 }}>
      <Router>
        <SkipLink />
        <Intro />
        <Navbar />
        <Routes />
        <Footer />
      </Router>
    </IconContext.Provider>
  )
}
