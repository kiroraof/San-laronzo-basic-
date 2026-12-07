import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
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
        <div className="container about-showcase-grid">
          <div className="about-photo">
            <img
              src="/image/dishes/6be98f22-bff8-41d9-b840-bd3109886b4d.jpg"
              alt={t.home.photos['dining-dish'].alt}
            />
          </div>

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
          </div>
        </div>
      </section>

      <section className="takeaway-banner">
        <div className="container takeaway-split">
          <div>
            <h2 className="takeaway-title">{t.about.ctaTitle}</h2>
          </div>
          <div className="takeaway-actions">
            <a
              className="btn-dark"
              href={restaurant.reservationUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.common.reserveTable} <ArrowUpRight size={15} strokeWidth={1.75} />
            </a>
            <Link className="btn-gold-outline" to="/menu">
              {t.about.ctaMenu} <ArrowUpRight size={15} strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
