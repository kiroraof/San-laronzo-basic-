import { useEffect } from 'react'
import { CalendarDays, ShoppingBag, MapPin, Clock, Mail, Phone, Navigation } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import { restaurant } from '../data/restaurantConfig'

export default function Contact() {
  useEffect(() => { document.title = 'Contact | San Lorenzo' }, [])

  return (
    <main className="contact-page">
      <header className="contact-header"><p className="eyebrow">Bezoek San Lorenzo</p><h1>Kom langs aan<br />onze tafel.</h1></header>

      <section className="contact-layout">
        <AnimatedSection className="contact-photo"><img src="/image/Untitled%20design.png" alt="Belevenis van San Lorenzo" /></AnimatedSection>
        <div className="contact-details">
          <AnimatedSection className="contact-block"><MapPin /><div><p className="eyebrow">Adres</p><h2>{restaurant.address}</h2><p>{restaurant.postalCode} {restaurant.city}, {restaurant.country}</p><a className="directions-link" href={restaurant.mapsUrl} target="_blank" rel="noopener noreferrer"><Navigation size={15} /> Route bekijken</a></div></AnimatedSection>
          <AnimatedSection className="contact-block" delay={0.08}><Clock /><div><p className="eyebrow">Openingstijden</p>{restaurant.openingHours.map((item) => <div className="hours-row" key={item.day}><span>{item.day}</span><strong>{item.time}</strong></div>)}</div></AnimatedSection>
          <AnimatedSection className="contact-block" delay={0.16}><div className="contact-icons"><Phone /><Mail /></div><div><p className="eyebrow">Contact</p><a href={restaurant.phoneHref}>{restaurant.phone}</a><a href={restaurant.emailHref}>{restaurant.email}</a><p className="kvk-line">KVK: {restaurant.kvk}</p></div></AnimatedSection>
        </div>
      </section>

      <section className="contact-actions">
        <AnimatedSection className="contact-action"><CalendarDays /><p className="eyebrow">Uw tafel</p><h2>Reserveer bij San Lorenzo</h2><a className="button button-dark" href={restaurant.reservationUrl} target="_blank" rel="noopener noreferrer">Reserveren <span>→</span></a></AnimatedSection>
        <AnimatedSection className="contact-action gold" delay={0.1}><ShoppingBag /><p className="eyebrow">Thuis genieten</p><h2>Bestel bij San Lorenzo</h2><a className="button button-cream" href={restaurant.orderingUrl} target="_blank" rel="noopener noreferrer">Online bestellen <span>→</span></a></AnimatedSection>
      </section>
    </main>
  )
}
