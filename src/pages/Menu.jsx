import { useEffect, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowUpRight, FileDown, Leaf, Sparkles } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { menuCategories, menuFilterGroups, menuItems, pickLang } from '../data/menuData'
import { restaurant } from '../data/restaurantConfig'

export default function Menu() {
  const { lang, t } = useLanguage()
  const [searchParams, setSearchParams] = useSearchParams()

  const categoryMap = useMemo(
    () => Object.fromEntries(menuCategories.map((c) => [c.id, c])),
    [],
  )

  const groupMap = useMemo(
    () => Object.fromEntries(menuFilterGroups.map((g) => [g.id, g])),
    [],
  )

  const requestedCategory = searchParams.get('category')
  const active =
    requestedCategory && groupMap[requestedCategory] ? requestedCategory : 'alles'

  const selectCategory = (id) => {
    if (id === 'alles') {
      setSearchParams({})
    } else {
      setSearchParams({ category: id })
    }
  }

  useEffect(() => {
    document.title = t.menu.docTitle
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.menu.metaDescription)
  }, [t.menu.docTitle, t.menu.metaDescription])

  const visibleGroups = useMemo(() => {
    if (active === 'alles') return menuFilterGroups
    return menuFilterGroups.filter((group) => group.id === active)
  }, [active])

  return (
    <main className="menu-page">
      <header className="page-banner">
        <div className="container">
          <p className="banner-eyebrow">{t.menu.bannerEyebrow}</p>
          <h1 className="banner-title">{t.menu.bannerTitle}</h1>
          <p className="banner-lead">{t.menu.bannerLead}</p>
          <div className="menu-banner-actions">
            <a
              className="btn-gold"
              href="/menukaart-san-lorenzo.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="San-Lorenzo-Menukaart.pdf"
            >
              <FileDown size={16} strokeWidth={1.75} />
              {t.menu.pdfLink}
            </a>
            <a
              className="btn-light-outline"
              href="/dessertkaart-san-lorenzo.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="San-Lorenzo-Dessertkaart.pdf"
            >
              <FileDown size={16} strokeWidth={1.75} />
              {t.menu.dessertPdfLink}
            </a>
          </div>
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
              onClick={() => selectCategory('alles')}
            >
              {t.menu.all}
            </button>
            {menuFilterGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={active === group.id}
                className={`category-pill ${active === group.id ? 'active' : ''}`}
                onClick={() => selectCategory(group.id)}
              >
                {pickLang(group.label, lang)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="written-menu-section" id="menu-overzicht">
        <div className="container">
          <div className="written-menu-head">
            <div>
              <p className="section-eyebrow">{t.menu.allDishesEyebrow}</p>
              <h2 className="section-title">
                {active === 'alles'
                  ? t.menu.allDishesTitle
                  : pickLang(groupMap[active]?.label, lang) || t.menu.allDishesTitle}
              </h2>
            </div>

            <div className="written-menu-legend" aria-label="Legenda">
              <span className="menu-legend-item">
                <Leaf size={13} strokeWidth={2} className="menu-veg-icon" />
                {t.menu.vegetarian}
              </span>
              <span className="menu-legend-item">
                <Sparkles size={13} strokeWidth={1.9} className="menu-spec-icon" />
                {t.menu.specialty}
              </span>
            </div>
          </div>

          <div
            className={`written-menu-grid ${visibleGroups.length === 1 ? 'single' : ''}`}
          >
            {visibleGroups.map((group) => {
              const allowed = new Set(group.categories)
              const items = menuItems.filter((item) => allowed.has(item.category))
              const notes = group.categories
                .map((catId) => categoryMap[catId]?.note)
                .filter(Boolean)
              const stories = group.categories
                .map((catId) => categoryMap[catId]?.story)
                .filter(Boolean)
              const footerNotes = group.categories
                .map((catId) => categoryMap[catId]?.footerNote)
                .filter(Boolean)

              return (
                <article className="written-category-card" key={group.id}>
                  <div className="written-category-header">
                    <h3 className="written-category-title">{pickLang(group.label, lang)}</h3>
                    {notes.map((note, idx) => (
                      <p className="written-category-note" key={idx}>
                        {pickLang(note, lang)}
                      </p>
                    ))}
                    {stories.map((story, idx) => (
                      <p className="written-category-story" key={idx}>
                        {pickLang(story, lang)}
                      </p>
                    ))}
                  </div>

                  <ul className="written-menu-list">
                    {items.map((item) => (
                      <li
                        key={item.id}
                        className={`written-menu-item ${item.specialty ? 'is-specialty' : ''}`}
                      >
                        <div className="written-item-top">
                          {item.number != null && (
                            <span className="written-item-num">{item.number}</span>
                          )}
                          <div className="written-item-name-wrap">
                            <span className="written-item-name">{pickLang(item.name, lang)}</span>
                            {item.veg && (
                              <span
                                className="menu-badge-veg"
                                title={t.menu.vegetarian}
                                aria-label={t.menu.vegetarian}
                              >
                                <Leaf size={12} strokeWidth={2.2} />
                              </span>
                            )}
                            {item.specialty && (
                              <span className="menu-badge-specialty">{t.menu.specialty}</span>
                            )}
                          </div>
                          {(item.price || item.secondaryPrice) && (
                            <>
                              <span className="written-item-dots" aria-hidden="true" />
                              <div className="written-item-price-col">
                                {item.price && (
                                  <span className="written-item-price">{item.price}</span>
                                )}
                                {item.secondaryPrice && (
                                  <span className="written-item-secondary-price">
                                    {pickLang(item.secondaryPrice, lang)}
                                  </span>
                                )}
                              </div>
                            </>
                          )}
                        </div>
                        {item.description && (
                          <p
                            className={`written-item-desc ${
                              item.number == null ? 'no-indent' : ''
                            }`}
                          >
                            {pickLang(item.description, lang)}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>

                  {footerNotes.map((note, idx) => (
                    <p className="written-category-footer-note" key={idx}>
                      {pickLang(note, lang)}
                    </p>
                  ))}
                </article>
              )
            })}
          </div>

          <div className="written-menu-footer">
            <p className="written-allergy-note">{t.menu.allergyNote}</p>
            <div className="written-menu-footer-links">
              <a
                className="inline-gold-link"
                href="/menukaart-san-lorenzo.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="San-Lorenzo-Menukaart.pdf"
              >
                <FileDown size={15} strokeWidth={1.75} />
                {t.menu.pdfLink}
              </a>
              <a
                className="inline-gold-link"
                href="/dessertkaart-san-lorenzo.pdf"
                target="_blank"
                rel="noopener noreferrer"
                download="San-Lorenzo-Dessertkaart.pdf"
              >
                <FileDown size={15} strokeWidth={1.75} />
                {t.menu.dessertPdfLink}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="takeaway-banner">
        <div className="container takeaway-split">
          <div>
            <p className="section-eyebrow">{t.common.takeawayEyebrow}</p>
            <h2 className="takeaway-title">{t.common.takeawayHeading}</h2>
          </div>
          <div className="takeaway-actions">
            <a
              className="btn-dark"
              href={restaurant.orderingUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.common.orderTakeaway} <ArrowUpRight size={15} strokeWidth={1.75} />
            </a>
            <Link className="btn-gold-outline" to="/reserveren">
              {t.common.reserveTable} <ArrowUpRight size={15} strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
