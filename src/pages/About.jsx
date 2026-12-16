import { useEffect } from 'react'
import { ArrowUpRight, MapPin } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { restaurant } from '../data/restaurantConfig'

export default function About() {
  const { t } = useLanguage()

  useEffect(() => {
    document.title = t.about.docTitle
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.about.metaDescription)
  }, [t.about.docTitle, t.about.metaDescription])

  return (
    <main className="about-page">
      <header className="page-banner">
        <div className="container">
          <p className="banner-eyebrow">{t.about.bannerEyebrow}</p>
          <h1 className="banner-title">{t.about.bannerTitle}</h1>
          <p className="banner-lead">{t.about.bannerLead}</p>
        </div>
      </header>

      <section className="story-band">
        <div className="container story-band-grid">
          <div>
            <p className="section-eyebrow">{t.about.storyEyebrow}</p>
            <h2 className="section-title">{t.about.storyTitle}</h2>
          </div>
          <div className="story-band-copy">
            <p>{t.about.storyText}</p>
          </div>
        </div>
      </section>

      <section className="about-showcase">
        <div className="container">
          <div className="about-values">
            <p className="section-eyebrow">{t.about.valuesEyebrow}</p>
            <h2 className="section-title">{t.about.valuesTitle}</h2>
            <p className="about-values-intro">{t.about.valuesIntro}</p>

            <div className="values-list">
              {t.about.values.map((val) => (
                <div className="value-row" key={val.number}>
                  <span className="value-num">{val.number}</span>
                  <div>
                    <h3>{val.title}</h3>
                    <p>{val.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {t.about.rating && (
              <div className="about-rating-card">
                <div className="about-rating-main">
                  <p className="section-eyebrow">{t.about.rating.eyebrow}</p>
                  <div className="about-rating-score-row">
                    <span className="about-rating-score">{t.about.rating.score}</span>
                    <div className="about-rating-stars" aria-label="4.6 out of 5 stars">
                      {[0, 1, 2, 3].map((i) => (
                        <svg key={i} viewBox="0 0 24 24" className="about-star" aria-hidden="true">
                          <path
                            d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z"
                            fill="#d9a638"
                          />
                        </svg>
                      ))}
                      <svg viewBox="0 0 24 24" className="about-star" aria-hidden="true">
                        <defs>
                          <linearGradient id="halfStar60" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="60%" stopColor="#d9a638" />
                            <stop offset="60%" stopColor="#d9d4c7" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M12 2.5l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.4l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z"
                          fill="url(#halfStar60)"
                        />
                      </svg>
                    </div>
                  </div>
                  <p className="about-rating-reviews">{t.about.rating.reviewsLabel}</p>
                </div>

                <div className="about-rating-meta">
                  <p className="about-rating-place">
                    <MapPin size={15} strokeWidth={1.75} />
                    <span>{restaurant.name} · {restaurant.address}</span>
                  </p>
                  <a
                    className="btn-gold-outline"
                    href={restaurant.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.about.rating.cta} <ArrowUpRight size={15} strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}
