import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import MenuItemCard from '../components/MenuItemCard'
import { menuCategories, menuItems } from '../data/menuData'

export default function Menu() {
  const [active, setActive] = useState(menuCategories[0].id)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    document.title = 'Menu | San Lorenzo'
    document.querySelector('meta[name="description"]')?.setAttribute('content', 'Ontdek het menu van San Lorenzo.')
  }, [])

  const filtered = menuItems.filter((item) => item.category === active)

  return (
    <main className="menu-page">
      <header className="page-hero menu-hero">
        <motion.div className="page-hero-image" initial={reduceMotion ? false : { scale: 1.06 }} animate={{ scale: 1 }} transition={{ duration: 1.3 }}><img src="/image/840efd2d-837b-4dc2-85d0-d66320759e0c.jfif" alt="Italiaanse tafel bij San Lorenzo" /></motion.div>
        <div className="page-hero-shade" />
        <motion.div className="page-hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }}>
          <p className="eyebrow light">Onze keuken</p><h1>Het menu</h1><p>Seizoenen, ingrediënten en momenten aan tafel.</p>
        </motion.div>
        <a className="page-scroll" href="#menu-overzicht" aria-label="Naar het menu"><ArrowDown /></a>
      </header>

      <section className="menu-section" id="menu-overzicht">
        <div className="category-bar" role="tablist" aria-label="Menucategorieën">
          {menuCategories.map((category) => (
            <button key={category.id} type="button" role="tab" aria-selected={active === category.id} className={active === category.id ? 'active' : ''} onClick={() => setActive(category.id)}>
              {category.label}
              {active === category.id && <motion.span layoutId="category-underline" />}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={active} className="menu-results" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}>
            {filtered.length ? (
              <div className="menu-grid">
                {filtered.map((item, index) => <MenuItemCard item={item} index={index} key={item.id} />)}
              </div>
            ) : (
              <div className="menu-empty"><span>00</span><h2>Deze categorie wordt binnenkort gevuld</h2><p>Nieuwe gerechten worden hier geplaatst zodra ze beschikbaar zijn.</p></div>
            )}
          </motion.div>
        </AnimatePresence>
      </section>
    </main>
  )
}
