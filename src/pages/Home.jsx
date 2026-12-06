import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, CalendarDays, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react'
import AnimatedSection from '../components/AnimatedSection'
import { restaurant } from '../data/restaurantConfig'

const heroSlides = [
  { image: '/image/Untitled%20design.png', alt: 'Italiaanse restaurantervaring bij San Lorenzo', position: 'center 58%' },
  { image: '/image/6be98f22-bff8-41d9-b840-bd3109886b4d.jpg', alt: 'Gezellige Italiaanse restaurantatmosfeer', position: 'center 52%' },
  { image: '/image/6fedec89-f64c-4f99-a64d-b7dcc721483d.jfif', alt: 'Authentiek Italiaans gerecht', position: 'center 48%' },
  { image: '/image/8190ea0b-c061-404e-a082-24d672309d56.jfif', alt: 'Prachtig gepresenteerd Italiaans gerecht', position: 'center 50%' },
]

export default function Home() {
  const reduceMotion = useReducedMotion()
  const [activeSlide, setActiveSlide] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => { document.title = 'San Lorenzo | Italiaans restaurant' }, [])

  useEffect(() => {
    if (reduceMotion || paused) return undefined
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length)
    }, 6000)
    return () => window.clearInterval(timer)
  }, [paused, reduceMotion])

  const changeSlide = (direction) => {
    setPaused(true)
    setActiveSlide((current) => (current + direction + heroSlides.length) % heroSlides.length)
  }

  const touchStartX = useRef(0)
  const handleTouchStart = (event) => { touchStartX.current = event.changedTouches[0].clientX }
  const handleTouchEnd = (event) => {
    const distance = event.changedTouches[0].clientX - touchStartX.current
    if (Math.abs(distance) > 45) changeSlide(distance > 0 ? -1 : 1)
  }

  return (
    <main>
      <section className="home-hero" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <div className="hero-slides">
          <AnimatePresence initial={false} mode="wait">
            <motion.div className="hero-image" key={heroSlides[activeSlide].image} initial={reduceMotion ? false : { scale: 1.08, opacity: 0 }} animate={reduceMotion ? undefined : { scale: 1, opacity: 1 }} transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}>
              <img src={heroSlides[activeSlide].image} alt={heroSlides[activeSlide].alt} loading={activeSlide === 0 ? 'eager' : 'lazy'} fetchPriority={activeSlide === 0 ? 'high' : 'auto'} style={{ objectPosition: heroSlides[activeSlide].position }} />
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <motion.p className="eyebrow light" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.7 }}>Italiaanse gastvrijheid · Nederland</motion.p>
          <div className="hero-title" aria-label="Zet je zinnen, blijf aan tafel">
            {['Zet je zinnen', 'Blijf aan tafel'].map((line, lineIndex) => (
              <div className="title-line" key={line}>
                {line.split(' ').map((word, index) => (
                  <motion.span key={word} initial={reduceMotion ? false : { y: '110%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.55 + lineIndex * 0.18 + index * 0.07, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}>{word}&nbsp;</motion.span>
                ))}
              </div>
            ))}
          </div>
          <motion.p className="hero-intro" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05, duration: 0.7 }}>Een fijne Italiaanse tafel, waar tijd langzamer gaat en elk moment samen smaakt.</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.25 }}>
            <Link className="button button-gold" to="/menu">Bekijk onze menukaart <ArrowUpRight size={17} /></Link>
            <a className="text-link light-link" href={restaurant.reservationUrl} target="_blank" rel="noopener noreferrer">Reserveer een tafel <ArrowUpRight size={16} /></a>
          </motion.div>
        </div>
        <motion.a className="hero-scroll" href="#voorstellen" aria-label="Scroll naar beneden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}><ArrowDown size={18} /></motion.a>
        <div className="slide-controls">
          <button className="control prev" onClick={() => changeSlide(-1)} aria-label="Vorige slide">
            <ChevronLeft size={24} />
          </button>
          <button className="control next" onClick={() => changeSlide(1)} aria-label="Volgende slide">
            <ChevronRight size={24} />
          </button>
        </div>
        <div className="slide-indicators" aria-label="Kies een hero-afbeelding">
          {heroSlides.map((slide, index) => (
            <button key={slide.image} type="button" className={index === activeSlide ? 'active' : ''} onClick={() => { setPaused(true); setActiveSlide(index) }} aria-label={`Bekijk slide ${index + 1}`} aria-current={index === activeSlide ? 'true' : undefined}><span /></button>
          ))}
        </div>
      </section>

      <section className="intro-section" id="voorstellen">
        <AnimatedSection className="intro-label"><span>San Lorenzo</span><span>Italia</span></AnimatedSection>
        <AnimatedSection className="intro-copy" delay={0.08}>
          <p className="eyebrow">Ons gevoel voor koken</p>
          <h2>Een ode aan Italiaanse eenvoud, bereid met aandacht.</h2>
          <p>Bij San Lorenzo draait het om echte gastvrijheid: mooie ingrediënten, lang aanschuiven en smaak die uit zichzelf spreekt.</p>
          <Link className="text-link" to="/over-ons">Lees ons verhaal <ArrowUpRight size={16} /></Link>
        </AnimatedSection>
      </section>

      <section className="editorial-feature">
        <AnimatedSection className="feature-image"><img src="/image/6be98f22-bff8-41d9-b840-bd3109886b4d.jpg" alt="Keuken en gerechten van San Lorenzo" loading="lazy" /></AnimatedSection>
        <AnimatedSection className="feature-panel" delay={0.12}>
          <p className="eyebrow">Aan tafel</p>
          <h2>Van het eerste glas tot het laatste broodje.</h2>
          <p>Een ontspannen Italiaanse ervaring, vormgegeven met zorg voor sfeer, detail en samenzijn.</p>
          <Link className="button button-dark" to="/menu">Bekijk het menu <ArrowUpRight size={17} /></Link>
        </AnimatedSection>
      </section>

      <section className="dish-section">
        <AnimatedSection className="section-heading">
          <div><p className="eyebrow">Uit onze keuken</p><h2>Een voorproefje</h2></div>
          <Link className="text-link" to="/menu">Bekijk alle categorieën <ArrowUpRight size={16} /></Link>
        </AnimatedSection>
        <div className="dish-grid">
          {[['/image/6fedec89-f64c-4f99-a64d-b7dcc721483d.jfif', 'Voorbeeldgerecht', 'Een plaats voor het volledige gerecht later'], ['/image/8190ea0b-c061-404e-a082-24d672309d56.jfif', 'Voorbeeldgerecht', 'Een plaats voor het volledige gerecht later']].map(([image, name, text], index) => (
            <AnimatedSection className="dish-card" delay={index * 0.1} key={name + index}><div><img src={image} alt="Voorbeeldfoto voor het San Lorenzo-menu" loading="lazy" /></div><p>{text}</p><h3>{name}</h3></AnimatedSection>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <AnimatedSection className="cta-card cta-reserve">
          <CalendarDays size={24} /><p className="eyebrow light">Reserveren</p><h2>Uw tafel staat klaar.</h2><a className="button button-cream" href={restaurant.reservationUrl} target="_blank" rel="noopener noreferrer">Reserveren <ArrowUpRight size={17} /></a>
        </AnimatedSection>
        <AnimatedSection className="cta-card cta-order" delay={0.12}>
          <ShoppingBag size={24} /><p className="eyebrow">Online bestellen</p><h2>Italiaans thuis genieten.</h2><a className="button button-dark" href={restaurant.orderingUrl} target="_blank" rel="noopener noreferrer">Online bestellen <ArrowUpRight size={17} /></a>
        </AnimatedSection>
      </section>
    </main>
  )
}
