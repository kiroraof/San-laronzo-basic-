import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarDays, Menu as MenuIcon, ShoppingBag, X } from 'lucide-react'
import { restaurant } from '../data/restaurantConfig'

const links = [
  ['/', 'Home'],
  ['/menu', 'Menu'],
  ['/over-ons', 'Over ons'],
  ['/contact', 'Contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const updateNavbar = () => setScrolled(window.scrollY > 28)
    updateNavbar()
    window.addEventListener('scroll', updateNavbar, { passive: true })
    return () => window.removeEventListener('scroll', updateNavbar)
  }, [])

  return (
    <header className={`navbar ${isHome ? 'home-navbar' : 'inner-navbar'} ${scrolled ? 'scrolled' : ''}`}>
      <Link className="brand" to="/" aria-label="Ga naar de homepage">
        <img src="/logo-transparent.png" alt="San Lorenzo" />
      </Link>

      <nav className="desktop-nav" aria-label="Hoofdnavigatie">
        {links.map(([to, label]) => (
          <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>
        ))}
      </nav>

      <div className="nav-actions">
        <a className="nav-reserve" href={restaurant.reservationUrl} target="_blank" rel="noopener noreferrer" aria-label="Reserveren bij San Lorenzo">
          <CalendarDays size={17} /> Reserveren
        </a>
        <a className="nav-order" href={restaurant.orderingUrl} target="_blank" rel="noopener noreferrer" aria-label="Online bestellen bij San Lorenzo">
          <ShoppingBag size={16} /> Online bestellen
        </a>
      </div>

      <button className="menu-toggle" type="button" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? 'Sluit menu' : 'Open menu'}>
        {open ? <X /> : <MenuIcon />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.nav className="mobile-nav" aria-label="Mobiele hoofdnavigatie" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            {links.map(([to, label], index) => (
              <motion.div key={to} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }}>
                <NavLink to={to} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>
              </motion.div>
            ))}
            <a href={restaurant.reservationUrl} target="_blank" rel="noopener noreferrer">Reserveren</a>
            <a href={restaurant.orderingUrl} target="_blank" rel="noopener noreferrer">Online bestellen</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
