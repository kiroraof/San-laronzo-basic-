import { Link } from 'react-router-dom'
import { useLanguage } from '../context/useLanguage'
import { restaurant } from '../data/restaurantConfig'
import SocialLinks from './SocialLinks'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <Link className="brand footer-brand" to="/" aria-label="San Lorenzo Ristorante">
            <img src="/logo-transparent.png" alt="San Lorenzo monogram" />
            <span className="brand-text">
              <span className="brand-name">SAN LORENZO</span>
              <span className="brand-sub">RISTORANTE</span>
            </span>
          </Link>

          <div className="footer-contact">
            <p>{t.footer.addressLine}</p>
            <p>{t.footer.hoursLine}</p>
            <p>
              <a href={restaurant.phoneHref}>023 524 9255</a> ·{' '}
              <a href={restaurant.whatsappTelHref}>{restaurant.whatsappPhone}</a> (
              <a href={restaurant.whatsappHref} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              )
            </p>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <span>{t.footer.copyright}</span>
          <SocialLinks variant="footer" showLabels />
        </div>
      </div>
    </footer>
  )
}
