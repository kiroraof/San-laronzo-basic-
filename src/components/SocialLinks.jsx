import { restaurant } from '../data/restaurantConfig'

export function FacebookIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.13c-.29-.04-1.3-.13-2.47-.13-2.45 0-4.12 1.49-4.12 4.23v2.37H7.44v3.2h2.76V22h3.3z" />
    </svg>
  )
}

export function InstagramIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function SocialLinks({ variant = 'footer', showLabels = false }) {
  return (
    <div className={`social-links social-links-${variant}`}>
      {restaurant.facebookUrl && (
        <a
          className="social-link"
          href={restaurant.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook — San Lorenzo Ristorante"
        >
          <FacebookIcon size={showLabels ? 16 : 18} />
          {showLabels && <span>Facebook</span>}
        </a>
      )}
      {restaurant.instagramUrl && (
        <a
          className="social-link"
          href={restaurant.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram — San Lorenzo Ristorante"
        >
          <InstagramIcon size={showLabels ? 16 : 18} />
          {showLabels && <span>Instagram</span>}
        </a>
      )}
    </div>
  )
}
