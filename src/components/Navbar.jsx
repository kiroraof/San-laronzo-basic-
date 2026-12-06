import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronDown, Globe, Menu as MenuIcon, ShoppingBag, X } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { SUPPORTED_LANGUAGES } from '../data/translations'
import { restaurant } from '../data/restaurantConfig'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [langMenuOpen, setLangMenuOpen] = useState(false)
  const langRef = useRef(null)
  const { lang, setLang, t } = useLanguage()

  useEffect(() => {
    const onPointerDown = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangMenuOpen(false)
      }
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLangMenuOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const currentLang = SUPPORTED_LANGUAGES.find((item) => item.code === lang) || SUPPORTED_LANGUAGES[0]

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link
          className="brand"
          to="/"
          aria-label="San Lorenzo Ristorante"
          onClick={() => setOpen(false)}
        >
          <img src="/logo-transparent.png" alt="San Lorenzo monogram" />
          <span className="brand-text">
            <span className="brand-name">SAN LORENZO</span>
            <span className="brand-sub">RISTORANTE</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Hoofdnavigatie">
          <NavLink to="/" end>{t.nav.home}</NavLink>
          <NavLink to="/menu">{t.nav.menu}</NavLink>
          <NavLink to="/over-ons">{t.nav.about}</NavLink>
          <NavLink to="/contact">{t.nav.contact}</NavLink>
        </nav>

        <div className="nav-actions">
          <div className="lang-switcher" ref={langRef}>
            <button
              type="button"
              className="lang-trigger"
              onClick={() => setLangMenuOpen((v) => !v)}
              aria-expanded={langMenuOpen}
              aria-haspopup="listbox"
              aria-label={t.nav.languageLabel}
            >
              <Globe size={14} strokeWidth={1.75} />
              <span>{currentLang.short}</span>
              <ChevronDown size={13} strokeWidth={1.75} />
            </button>

            <AnimatePresence>
              {langMenuOpen && (
                <motion.ul
                  className="lang-dropdown"
                  role="listbox"
                  aria-label={t.nav.languageLabel}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.16 }}
                >
                  {SUPPORTED_LANGUAGES.map((option) => (
                    <li key={option.code}>
                      <button
                        type="button"
                        role="option"
                        aria-selected={lang === option.code}
                        className={`lang-option ${lang === option.code ? 'active' : ''}`}
                        onClick={() => {
                          setLang(option.code)
                          setLangMenuOpen(false)
                        }}
                      >
                        <span className="lang-option-code">{option.short}</span>
                        <span>{option.label}</span>
                      </button>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>

          <a
            className="nav-order"
            href={restaurant.orderingUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.nav.order}
          >
            <ShoppingBag size={15} strokeWidth={1.75} />
            {t.nav.order}
          </a>
          <a
            className="nav-cta"
            href={restaurant.reservationUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.nav.reserve}
          >
            {t.nav.reserve} <ArrowUpRight size={15} strokeWidth={1.75} />
          </a>
        </div>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
        >
          {open ? <X size={20} /> : <MenuIcon size={20} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            className="mobile-nav"
            aria-label="Mobiele navigatie"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
          >
            <NavLink to="/" end onClick={() => setOpen(false)}>{t.nav.home}</NavLink>
            <NavLink to="/menu" onClick={() => setOpen(false)}>{t.nav.menu}</NavLink>
            <NavLink to="/over-ons" onClick={() => setOpen(false)}>{t.nav.about}</NavLink>
            <NavLink to="/contact" onClick={() => setOpen(false)}>{t.nav.contact}</NavLink>

            <div className="mobile-lang-row" role="group" aria-label={t.nav.languageLabel}>
              {SUPPORTED_LANGUAGES.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  className={`mobile-lang-pill ${lang === option.code ? 'active' : ''}`}
                  onClick={() => setLang(option.code)}
                >
                  {option.short}
                </button>
              ))}
            </div>

            <a
              className="mobile-nav-order"
              href={restaurant.orderingUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              <ShoppingBag size={15} /> {t.nav.order}
            </a>
            <a
              className="mobile-nav-cta"
              href={restaurant.reservationUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
            >
              {t.nav.reserve} <ArrowUpRight size={15} />
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
