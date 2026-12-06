import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Expand, X } from 'lucide-react'
import MenuItemCard from '../components/MenuItemCard'
import { useLanguage } from '../context/useLanguage'
import { getDishImage, menuCategories, menuItems, pickLang } from '../data/menuData'
import { restaurant } from '../data/restaurantConfig'

const restaurantPhotoSources = [
  {
    id: 'evening-room',
    src: '/image/8190ea0b-c061-404e-a082-24d672309d56.jfif',
    featured: true,
  },
  {
    id: 'daylight-room',
    src: '/image/6fedec89-f64c-4f99-a64d-b7dcc721483d.jfif',
  },
  {
    id: 'signage',
    src: '/image/840efd2d-837b-4dc2-85d0-d66320759e0c.jfif',
  },
  {
    id: 'dining-dish',
    src: '/image/6be98f22-bff8-41d9-b840-bd3109886b4d.jpg',
  },
]

export default function Home() {
  const { lang, t } = useLanguage()
  const [selectedDish, setSelectedDish] = useState(null)
  const [selectedPhotoId, setSelectedPhotoId] = useState(null)

  useEffect(() => {
    document.title = t.home.docTitle
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.home.metaDescription)
  }, [t.home.docTitle, t.home.metaDescription])

  useEffect(() => {
    if (!selectedDish && !selectedPhotoId) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedDish(null)
        setSelectedPhotoId(null)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedDish, selectedPhotoId])

  const categoryMap = useMemo(
    () => Object.fromEntries(menuCategories.map((c) => [c.id, c])),
    [],
  )

  const featuredDishes = useMemo(
    () =>
      menuItems
        .filter((item) => item.featured)
        .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99))
        .slice(0, 3),
    [],
  )

  const restaurantPhotos = useMemo(
    () =>
      restaurantPhotoSources.map((photo) => ({
        ...photo,
        ...t.home.photos[photo.id],
      })),
    [t.home.photos],
  )

  const selectedPhoto = selectedPhotoId
    ? restaurantPhotos.find((p) => p.id === selectedPhotoId)
    : null

  return (
    <main className="home-page">
      <header className="home-hero">
        <div className="home-hero-media">
          <img
            src="/image/8190ea0b-c061-404e-a082-24d672309d56.jfif"
            alt={t.home.photos['evening-room'].alt}
          />
          <div className="home-hero-scrim" />
        </div>

        <div className="container home-hero-inner">
          <motion.div
            className="home-hero-content"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <p className="banner-eyebrow">{t.home.heroEyebrow}</p>
            <h1 className="home-hero-title">{t.home.heroTitle}</h1>
            <p className="banner-lead">{t.home.heroLead}</p>

            <div className="home-hero-actions">
              <Link className="btn-gold" to="/menu">
                {t.home.heroMenuBtn} <ArrowUpRight size={15} strokeWidth={1.75} />
              </Link>
              <a
                className="btn-light-outline"
                href={restaurant.reservationUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.common.reserveTable} <ArrowUpRight size={15} strokeWidth={1.75} />
              </a>
            </div>
          </motion.div>
        </div>
      </header>

      <section className="story-band">
        <div className="container story-band-grid">
          <div>
            <p className="section-eyebrow">{t.home.storyEyebrow}</p>
            <h2 className="section-title">{t.home.storyTitle}</h2>
          </div>
          <div className="story-band-copy">
            <p>{t.home.storyText}</p>
            <Link className="inline-gold-link" to="/over-ons">
              {t.home.storyLink} <ArrowUpRight size={14} strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </section>

      <section className="gallery-section" aria-label={t.home.galleryTitle}>
        <div className="container">
          <div className="section-head-split">
            <div>
              <p className="section-eyebrow">{t.home.galleryEyebrow}</p>
              <h2 className="section-title">{t.home.galleryTitle}</h2>
            </div>
            <Link className="inline-gold-link" to="/contact">
              {t.home.galleryLink} <ArrowUpRight size={14} strokeWidth={1.75} />
            </Link>
          </div>

          <div className="restaurant-gallery-grid">
            {restaurantPhotos.map((photo, index) => (
              <motion.article
                key={photo.id}
                className={`gallery-card ${photo.featured ? 'gallery-card-wide' : ''}`}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <button
                  type="button"
                  className="gallery-card-trigger"
                  onClick={() => setSelectedPhotoId(photo.id)}
                  aria-label={`${t.home.zoomLabel}: ${photo.title}`}
                >
                  <div className="gallery-card-media">
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                    <span className="gallery-zoom-badge" aria-hidden="true">
                      <Expand size={14} />
                    </span>
                  </div>
                  <div className="gallery-card-body">
                    <span className="dish-card-eyebrow">{photo.eyebrow}</span>
                    <h3>{photo.title}</h3>
                    <p>{photo.caption}</p>
                  </div>
                </button>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="featured-section alt-surface">
        <div className="container">
          <div className="section-head-split">
            <div>
              <p className="section-eyebrow">{t.home.featuredEyebrow}</p>
              <h2 className="section-title">{t.home.featuredTitle}</h2>
            </div>
            <Link className="inline-gold-link" to="/menu">
              {t.home.featuredLink} <ArrowUpRight size={14} strokeWidth={1.75} />
            </Link>
          </div>

          <div className="featured-grid">
            {featuredDishes.map((item, index) => (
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
            <a
              className="btn-gold-outline"
              href={restaurant.reservationUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.common.reserveTable} <ArrowUpRight size={15} strokeWidth={1.75} />
            </a>
          </div>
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
              aria-labelledby="home-dish-modal-title"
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
                    categoryMap[selectedDish.category]?.eyebrow || selectedDish.category,
                    lang,
                  ).toUpperCase()}
                </span>
                <div className="dish-modal-header">
                  <h3 id="home-dish-modal-title">{pickLang(selectedDish.name, lang)}</h3>
                  <span className="dish-modal-price">{selectedDish.price}</span>
                </div>
                <p className="dish-modal-desc">{pickLang(selectedDish.description, lang)}</p>
                {selectedDish.details && (
                  <p className="dish-modal-extra">{pickLang(selectedDish.details, lang)}</p>
                )}

                <div className="dish-modal-actions">
                  <Link className="btn-dark" to="/menu" onClick={() => setSelectedDish(null)}>
                    {t.common.fullMenuCta} <ArrowUpRight size={15} />
                  </Link>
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

        {selectedPhoto && (
          <motion.div
            className="dish-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhotoId(null)}
          >
            <motion.div
              className="dish-modal photo-lightbox"
              role="dialog"
              aria-modal="true"
              aria-labelledby="photo-lightbox-title"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="dish-modal-close"
                aria-label={t.common.closePhoto}
                onClick={() => setSelectedPhotoId(null)}
              >
                <X size={18} />
              </button>
              <div className="photo-lightbox-media">
                <img src={selectedPhoto.src} alt={selectedPhoto.alt} />
              </div>
              <div className="dish-modal-body">
                <span className="dish-card-eyebrow">{selectedPhoto.eyebrow}</span>
                <h3 id="photo-lightbox-title" className="photo-lightbox-title">
                  {selectedPhoto.title}
                </h3>
                <p className="dish-modal-desc">{selectedPhoto.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
