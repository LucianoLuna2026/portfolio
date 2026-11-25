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

function Routes() {
  const { path } = useRouter()
  const [, catSlug, subSlug, projSlug] = path.split('/')
  const category = catSlug ? findCategory(catSlug) : undefined
  const sub = category?.subs.find((s) => s.slug === subSlug)

  const project = sub?.projects?.find((x) => x.slug === projSlug)

  let page = <Home />
  if (category && sub && project) page = <ProjectPage category={category} sub={sub} project={project} />
  else if (category && sub) page = <SubCategoryPage category={category} sub={sub} />
  else if (category && !subSlug) page = <CategoryPage category={category} />

  return (
    <main key={path} className="anim-fade" style={{ animationDuration: '.6s' }}>
      {page}
      {/* Contacto en toda la web: grande en el inicio, compacto en las demás páginas */}
      <Contact size={path === '/' ? 'large' : 'compact'} />
    </main>
  )
}

export default function App() {
  return (
    // Tamaño por defecto de los íconos Phosphor (antes 18px en los SVG propios)
    <IconContext.Provider value={{ size: 18 }}>
      <Router>
        <Intro />
        <Navbar />
        <Routes />
        <Footer />
      </Router>
    </IconContext.Provider>
  )
}
