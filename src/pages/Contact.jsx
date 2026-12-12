import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import SocialLinks from '../components/SocialLinks'
import { useLanguage } from '../context/useLanguage'
import { restaurant } from '../data/restaurantConfig'

export default function Contact() {
  const { t } = useLanguage()

  useEffect(() => {
    document.title = t.contact.docTitle
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', t.contact.metaDescription)
  }, [t.contact.docTitle, t.contact.metaDescription])

  return (
    <main className="contact-page">
      <header className="page-banner">
        <div className="container">
          <p className="banner-eyebrow">{t.contact.bannerEyebrow}</p>
          <h1 className="banner-title">{t.contact.bannerTitle}</h1>
          <p className="banner-lead">{t.contact.bannerLead}</p>
        </div>
      </header>

      <section className="contact-main">
        <div className="container contact-grid">
          <div className="contact-card">
            <div className="contact-card-icon">
              <MapPin size={20} strokeWidth={1.75} />
            </div>
            <p className="section-eyebrow">{t.contact.addressEyebrow}</p>
            <h3>Leidsevaart 338 Zwart</h3>
            <p className="contact-muted">2014 HK Haarlem, {t.contact.country}</p>
            <a
              className="inline-gold-link"
              href={restaurant.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.contact.routeLink} <ArrowUpRight size={14} strokeWidth={1.75} />
            </a>
          </div>

          <div className="contact-card">
            <div className="contact-card-icon">
              <Clock size={20} strokeWidth={1.75} />
            </div>
            <p className="section-eyebrow">{t.contact.hoursEyebrow}</p>
            <h3>{t.contact.hoursTitle}</h3>
            <div className="contact-hours">
              {restaurant.openingHours.map((item, idx) => (
                <div className="contact-hours-row" key={item.day}>
                  <span>{t.contact.days[idx] || item.day}</span>
                  <strong>{idx === 0 ? t.contact.closed : item.time}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-card">
            <div className="contact-card-icon">
              <Phone size={20} strokeWidth={1.75} />
            </div>
            <p className="section-eyebrow">{t.contact.reachEyebrow}</p>
            <h3>{t.contact.reachTitle}</h3>
            <div className="contact-links">
              <a href={restaurant.phoneHref}>
                <Phone size={15} /> 023 524 9255
              </a>
              <a href={restaurant.whatsappTelHref}>
                <Phone size={15} /> {restaurant.whatsappPhone}
              </a>
              <a
                href={restaurant.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={15} /> {restaurant.whatsappPhone} (WhatsApp)
              </a>
              <a href={restaurant.emailHref}>
                <Mail size={15} /> {restaurant.email}
              </a>
            </div>
            <SocialLinks variant="contact" showLabels />
            <p className="contact-kvk">KVK: {restaurant.kvk}</p>
          </div>
        </div>
      </section>

      <section className="takeaway-banner">
        <div className="container takeaway-split">
          <div>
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
