import { Link } from 'react-router-dom'
import { ArrowUpRight, AtSign } from 'lucide-react'
import { restaurant } from '../data/restaurantConfig'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <img className="footer-logo" src="/logo-transparent.png" alt="San Lorenzo" />
          <p>Italiaanse gastvrijheid in Haarlem, met aandacht voor sfeer, smaak en samenzijn.</p>
        </div>
        <div>
          <h3>Ontdek</h3>
          <Link to="/menu">Bekijk onze menukaart</Link>
          <Link to="/over-ons">Ons verhaal</Link>
          <Link to="/contact">Contact</Link>
        </div>
        <div>
          <h3>Bezoek</h3>
          <p>{restaurant.fullAddress}</p>
          <a href={restaurant.phoneHref}>{restaurant.phone}</a>
          <a href={restaurant.emailHref}>{restaurant.email}</a>
          <p className="footer-kvk">KVK: {restaurant.kvk}</p>
        </div>
        <div>
          <h3>Openingstijden</h3>
          <div className="footer-hours">
            {restaurant.openingHours.map((item) => (
              <div className="footer-hours-row" key={item.day}><span>{item.day}</span><strong>{item.time}</strong></div>
            ))}
          </div>
          <a href={restaurant.reservationUrl} target="_blank" rel="noopener noreferrer">Reserveren <ArrowUpRight size={14} /></a>
          <a href={restaurant.orderingUrl} target="_blank" rel="noopener noreferrer">Online bestellen <ArrowUpRight size={14} /></a>
          <div className="social-links">
            {restaurant.instagramUrl && (
              <a href={restaurant.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="San Lorenzo op Instagram"><AtSign size={17} /></a>
            )}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} San Lorenzo</span>
        <span>Italiaanse keuken · Haarlem</span>
      </div>
    </footer>
  )
}
