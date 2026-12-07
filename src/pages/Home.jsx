import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import ImageSlideshow from '../components/ImageSlideshow'
import { useLanguage } from '../context/useLanguage'
import { restaurant } from '../data/restaurantConfig'
import { isChristmasSeason } from '../utils/christmasSeason'

const SLIDE_INTERVAL_MS = 5000

const heroPhotoSources = [
  {
    src: '/image/resturant/san_lorenzo_foto_3_original.jpg',
    objectPosition: 'center 42%',
  },
  {
    src: '/image/resturant/sanlorenzo-1.webp',
    objectPosition: 'center 52%',
  },
  {
    src: '/image/resturant/WhatsApp Image 2026-12-06 at 5.55.47 PM.jpeg?v=2',
    objectPosition: 'center 58%',
  },
  {
    src: '/image/resturant/8190ea0b-c061-404e-a082-24d672309d56.jfif',
    objectPosition: 'center 58%',
  },
  {
    src: '/image/resturant/san-lorenzo.jpg',
    objectPosition: 'center 55%',
  },
  {
    src: '/image/resturant/Untitled design.png',
    objectPosition: 'center 50%',
  },
]

const foodPhotoSources = [
  '/image/dishes/63cf3aa4-8368-4f2b-90de-27091d0adf2a.jpg',
  '/image/dishes/6eab2ab0-023e-4c9f-aafa-fae545585e37.jpg',
  '/image/dishes/e2139fff-9f1c-4b25-a052-b7deb34921b5.jpg',
  '/image/dishes/54a5c8f0-50b5-4e14-bff0-1d5a0b48c73a.jpg',
  '/image/dishes/6be98f22-bff8-41d9-b840-bd3109886b4d.jpg',
  '/image/dishes/67764157_2443966805649313_136979267417276416_n.jpg',
  '/image/dishes/74161628_2585550841490908_3378467196823928832_n.jpg',
  '/image/dishes/80061333_2706602652719059_2995818613279031296_n.jpg',
  '/image/dishes/85122471_2818850414827615_7049446109164339200_n.jpg',
  '/image/dishes/909694390_1796791979116849_8272032215459533493_n.jpg',
  '/image/dishes/912474126_1796791942450186_1845917807360944908_n.jpg',
  '/image/dishes/9ea09640-7fad-4e82-83fb-ab630c5abadc.jpg',
  '/image/dishes/de370897-68fd-476c-adfc-abf04dc0d2ea.jpg',
  '/image/dishes/WhatsApp Image 2026-12-07 at 2.45.58 PM.jpeg',
  '/image/dishes/WhatsApp Image 2026-12-07 at 2.47.45 PM.jpeg',
]

const dessertPhotoSources = [
  '/image/desert/WhatsApp Image 2026-12-07 at 2.40.26 PM.jpeg',
  '/image/desert/WhatsApp Image 2026-12-07 at 2.41.37 PM.jpeg',
  '/image/desert/WhatsApp Image 2026-12-07 at 2.42.30 PM.jpeg',
  '/image/desert/WhatsApp Image 2026-12-07 at 2.43.37 PM.jpeg',
  '/image/desert/WhatsApp Image 2026-12-07 at 2.44.07 PM.jpeg',
  '/image/desert/WhatsApp Image 2026-12-07 at 2.44.33 PM.jpeg',
]

const eventPhotoSources = [
  '/image/fastival/WhatsApp Image 2026-12-07 at 2.50.24 PM2.jpeg',
  '/image/fastival/WhatsApp Image 2026-12-07 at 2.50.24 PM3.jpeg',
  '/image/fastival/WhatsApp Image 2026-12-07 at 2.50.24 PM.jpeg',
  '/image/fastival/7e31be3e-699e-44d4-977e-ad129457cbc9.jpg',
  '/image/fastival/5301a903-3332-40d5-9390-00b8bd49c97e.jpg',
  '/image/fastival/b9845d2b-dd26-4ac1-b43a-65812e526bc3.jpg',
  '/image/fastival/920315115_29385362761083019_807393016076244640_n.jpg',
  '/image/fastival/920629995_29385362104416418_5005485469333535948_n.jpg',
  '/image/fastival/923788388_29385362507749711_4751947157939152687_n.jpg',
]

const christmasPhotoSources = [
  '/image/christmas/50330770_2112144155498248_1374074756566876160_n.jpg',
  '/image/christmas/67965307_2443966608982666_6732012450775826432_n.jpg',
  '/image/christmas/78621969_2675529862493005_5837664744940503040_n.jpg',
]

export default function Home() {
  const { t } = useLanguage()
  const [lightbox, setLightbox] = useState(null)

  useEffect(() => {
    document.title = t.home.docTitle
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.home.metaDescription)
  }, [t.home.docTitle, t.home.metaDescription])

  useEffect(() => {
    if (!lightbox) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightbox(null)
      } else if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.images.length } : null,
        )
      } else if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.images.length) % prev.images.length,
              }
            : null,
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightbox])

  const heroSlides = useMemo(
    () =>
      heroPhotoSources.map((photo) => ({
        ...photo,
        alt: t.home.photos['evening-room'].alt,
      })),
    [t.home.photos],
  )

  const christmasActive = isChristmasSeason()

  const showcaseBlocks = useMemo(() => {
    const blocks = [
      {
        id: 'food',
        ...t.home.showcaseBlocks.food,
        images: foodPhotoSources.map((src) => ({
          src,
          alt: t.home.showcaseBlocks.food.alt,
        })),
        actionType: 'internal',
        to: '/menu',
        buttonClass: 'btn-dark',
      },
      {
        id: 'desserts',
        ...t.home.showcaseBlocks.desserts,
        images: dessertPhotoSources.map((src) => ({
          src,
          alt: t.home.showcaseBlocks.desserts.alt,
        })),
        actionType: 'internal',
        to: '/menu?category=desserts',
        buttonClass: 'btn-dark',
      },
      {
        id: 'events',
        ...t.home.showcaseBlocks.events,
        images: eventPhotoSources.map((src) => ({
          src,
          alt: t.home.showcaseBlocks.events.alt,
        })),
        actionType: 'external',
        href: restaurant.reservationUrl,
        buttonClass: 'btn-gold',
      },
    ]

    if (christmasActive) {
      blocks.push({
        id: 'christmas',
        ...t.home.showcaseBlocks.christmas,
        images: christmasPhotoSources.map((src) => ({
          src,
          alt: t.home.showcaseBlocks.christmas.alt,
        })),
        actionType: 'internal',
        to: '/kerstmenu',
        buttonClass: 'btn-dark',
        secondaryHref: restaurant.reservationUrl,
        secondaryLabel: t.home.showcaseBlocks.christmas.reserveCta,
        isChristmas: true,
      })
    }

    return blocks
  }, [christmasActive, t.home.showcaseBlocks])

  return (
    <main className="home-page">
      <header className="home-hero">
        <div className="home-hero-media">
          <ImageSlideshow
            images={heroSlides}
            intervalMs={SLIDE_INTERVAL_MS}
            className="hero-slideshow"
            showDots
            dotsClassName="hero-slideshow-dots"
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

          <div className="showcase-blocks">
            {showcaseBlocks.map((block, index) => (
              <motion.article
                key={block.id}
                className={`showcase-block ${block.isChristmas ? 'showcase-block-christmas' : ''}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
              >
                <div className="showcase-block-media">
                  <ImageSlideshow
                    images={block.images}
                    intervalMs={SLIDE_INTERVAL_MS}
                    showControls
                    showFullImage
                    expandLabel={`${t.home.zoomLabel}: ${block.title}`}
                    onExpand={(_currentImg, currentIdx) =>
                      setLightbox({
                        images: block.images,
                        index: currentIdx,
                        eyebrow: block.eyebrow,
                        title: block.title,
                        caption: block.text,
                      })
                    }
                  />
                </div>

                <div className="showcase-block-body">
                  <span className="dish-card-eyebrow">{block.eyebrow}</span>
                  <h3>{block.title}</h3>
                  <p>{block.text}</p>
                  <div className="showcase-block-actions">
                    {block.actionType === 'internal' ? (
                      <Link className={block.buttonClass} to={block.to}>
                        {block.cta} <ArrowUpRight size={15} strokeWidth={1.75} />
                      </Link>
                    ) : (
                      <a
                        className={block.buttonClass}
                        href={block.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {block.cta} <ArrowUpRight size={15} strokeWidth={1.75} />
                      </a>
                    )}
                    {block.secondaryHref && (
                      <a
                        className="btn-gold"
                        href={block.secondaryHref}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {block.secondaryLabel} <ArrowUpRight size={15} strokeWidth={1.75} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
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
        {lightbox && (
          <motion.div
            className="dish-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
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
                onClick={() => setLightbox(null)}
              >
                <X size={18} />
              </button>

              <div className="photo-lightbox-media">
                <img
                  key={lightbox.images[lightbox.index].src}
                  src={lightbox.images[lightbox.index].src}
                  alt={lightbox.images[lightbox.index].alt}
                />

                {lightbox.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="lightbox-arrow lightbox-arrow-prev"
                      aria-label="Previous photo"
                      onClick={() =>
                        setLightbox((prev) => ({
                          ...prev,
                          index: (prev.index - 1 + prev.images.length) % prev.images.length,
                        }))
                      }
                    >
                      <ChevronLeft size={20} strokeWidth={1.75} />
                    </button>
                    <button
                      type="button"
                      className="lightbox-arrow lightbox-arrow-next"
                      aria-label="Next photo"
                      onClick={() =>
                        setLightbox((prev) => ({
                          ...prev,
                          index: (prev.index + 1) % prev.images.length,
                        }))
                      }
                    >
                      <ChevronRight size={20} strokeWidth={1.75} />
                    </button>
                    <span className="lightbox-counter">
                      {lightbox.index + 1} / {lightbox.images.length}
                    </span>
                  </>
                )}
              </div>

              {lightbox.images.length > 1 && (
                <div className="lightbox-thumbs" role="tablist" aria-label={lightbox.title}>
                  {lightbox.images.map((img, i) => (
                    <button
                      key={img.src}
                      type="button"
                      role="tab"
                      aria-selected={i === lightbox.index}
                      className={`lightbox-thumb ${i === lightbox.index ? 'active' : ''}`}
                      onClick={() => setLightbox((prev) => ({ ...prev, index: i }))}
                    >
                      <img src={img.src} alt={`${lightbox.title} ${i + 1}`} loading="lazy" />
                    </button>
                  ))}
                </div>
              )}

              <div className="dish-modal-body">
                <span className="dish-card-eyebrow">{lightbox.eyebrow}</span>
                <h3 id="photo-lightbox-title" className="photo-lightbox-title">
                  {lightbox.title}
                </h3>
                <p className="dish-modal-desc">{lightbox.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  )
}
