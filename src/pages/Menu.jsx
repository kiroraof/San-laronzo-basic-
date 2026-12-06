import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import MenuItemCard from '../components/MenuItemCard'
import { useLanguage } from '../context/useLanguage'
import { getDishImage, menuCategories, menuItems, pickLang } from '../data/menuData'
import { restaurant } from '../data/restaurantConfig'

export default function Menu() {
  const { lang, t } = useLanguage()
  const [active, setActive] = useState('alles')
  const [selectedDish, setSelectedDish] = useState(null)

  useEffect(() => {
    document.title = t.menu.docTitle
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.menu.metaDescription)
  }, [t.menu.docTitle, t.menu.metaDescription])

  useEffect(() => {
    if (!selectedDish) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedDish(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedDish])

  const categoryMap = useMemo(
    () => Object.fromEntries(menuCategories.map((c) => [c.id, c])),
    [],
  )

  const featuredItems = useMemo(
    () =>
      menuItems
        .filter((item) => item.featured)
        .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99)),
    [],
  )

  const visibleCategories = useMemo(() => {
    if (active === 'alles') return menuCategories
    return menuCategories.filter((cat) => cat.id === active)
  }, [active])

  const selectedCategory = selectedDish ? categoryMap[selectedDish.category] : null

  return (
    <main className="menu-page">
      <header className="page-banner">
        <div className="container">
          <p className="banner-eyebrow">{t.menu.bannerEyebrow}</p>
          <h1 className="banner-title">{t.menu.bannerTitle}</h1>
          <p className="banner-lead">{t.menu.bannerLead}</p>
          <a
            className="banner-pdf-link"
            href="/menukaart-san-lorenzo.pdf"
            target="_blank"
            rel="noopener noreferrer"
            download="San-Lorenzo-Menukaart.pdf"
          >
            {t.menu.pdfLink} <ArrowUpRight size={14} strokeWidth={1.75} />
          </a>
        </div>
      </header>

      <section className="category-band" aria-label={t.menu.chooseCategory}>
        <div className="container">
          <p className="category-band-label">{t.menu.chooseCategory}</p>
          <div className="category-pills" role="tablist" aria-label={t.menu.chooseCategory}>
            <button
              type="button"
              role="tab"
              aria-selected={active === 'alles'}
              className={`category-pill ${active === 'alles' ? 'active' : ''}`}
              onClick={() => setActive('alles')}
            >
              {t.menu.all}
            </button>
            {menuCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={active === category.id}
                className={`category-pill ${active === category.id ? 'active' : ''}`}
                onClick={() => setActive(category.id)}
              >
                {pickLang(category.label, lang)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {active === 'alles' && featuredItems.length > 0 && (
        <section className="featured-section">
          <div className="container">
            <p className="section-eyebrow">{t.menu.featuredEyebrow}</p>
            <h2 className="section-title">{t.menu.featuredTitle}</h2>

            <div className="featured-grid">
              {featuredItems.map((item, index) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  categoryEyebrow={pickLang(
                    categoryMap[item.category]?.eyebrow || item.category,
                    lang,
                  ).toUpperCase()}
                  index={index}
                  onSelect={setSelectedDish}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="all-dishes-section" id="menu-overzicht">
        <div className="container">
          <p className="section-eyebrow">{t.menu.allDishesEyebrow}</p>
          <h2 className="section-title">
            {active === 'alles'
              ? t.menu.allDishesTitle
              : pickLang(categoryMap[active]?.label, lang) || t.menu.allDishesTitle}
          </h2>
          <p className="all-dishes-note">{t.menu.allergyNote}</p>

          <div className="menu-category-sections">
            {visibleCategories.map((category) => {
              const items = menuItems.filter((item) => item.category === category.id)
              return (
                <div className="menu-category-block" key={category.id}>
                  <div className="menu-category-block-head">
                    <h3 className="menu-category-heading">{pickLang(category.label, lang)}</h3>
                    {category.note && (
                      <p className="menu-category-subnote">{pickLang(category.note, lang)}</p>
                    )}
                  </div>

                  <div className="featured-grid">
                    {items.map((item, index) => (
                      <MenuItemCard
                        key={item.id}
                        item={item}
                        categoryEyebrow={pickLang(
                          category.eyebrow || category.label,
                          lang,
                        ).toUpperCase()}
                        index={index}
                        onSelect={setSelectedDish}
                      />
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="takeaway-banner">
        <div className="container">
          <h2 className="takeaway-title">{t.common.takeawayHeading}</h2>
          <a
            className="btn-dark"
            href={restaurant.orderingUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.common.orderTakeaway} <ArrowUpRight size={15} strokeWidth={1.75} />
          </a>
        </div>
      </section>

      <AnimatePresence>
        {selectedDish && (
          <motion.div
            className="dish-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDish(null)}
          >
            <motion.div
              className="dish-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="dish-modal-title"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="dish-modal-close"
                aria-label={t.common.closeWindow}
                onClick={() => setSelectedDish(null)}
              >
                <X size={18} />
              </button>

              <div className="dish-modal-media">
                <img src={getDishImage(selectedDish)} alt={pickLang(selectedDish.name, lang)} />
              </div>

              <div className="dish-modal-body">
                <span className="dish-card-eyebrow">
                  {pickLang(
                    selectedCategory?.eyebrow || selectedDish.category,
                    lang,
                  ).toUpperCase()}
                </span>
                <div className="dish-modal-header">
                  <h3 id="dish-modal-title">{pickLang(selectedDish.name, lang)}</h3>
                  <span className="dish-modal-price">{selectedDish.price}</span>
                </div>
                <p className="dish-modal-desc">{pickLang(selectedDish.description, lang)}</p>
                {selectedDish.details && (
                  <p className="dish-modal-extra">{pickLang(selectedDish.details, lang)}</p>
                )}
                {selectedCategory?.note && (
                  <p className="dish-modal-dietary">{pickLang(selectedCategory.note, lang)}</p>
                )}

                <div className="dish-modal-actions">
                  <a
                    className="btn-dark"
                    href={restaurant.reservationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.common.reserveTable} <ArrowUpRight size={15} />
                  </a>
                  <a
                    className="btn-gold-outline"
                    href={restaurant.orderingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.common.orderTakeaway} <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
