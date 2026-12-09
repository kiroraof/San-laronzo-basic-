import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ChristmasOverlay from './components/ChristmasOverlay'
import Home from './pages/Home'
import Menu from './pages/Menu'
import ChristmasMenu from './pages/ChristmasMenu'
import Reserve from './pages/Reserve'
import About from './pages/About'
import Contact from './pages/Contact'
import './App.css'

function ScrollAndMeta() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/kerstmenu" element={<ChristmasMenu />} />
          <Route path="/reserveren" element={<Reserve />} />
          <Route path="/over-ons" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  useEffect(() => {
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
  }, [])

  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollAndMeta />
        <Navbar />
        <ChristmasOverlay />
        <AnimatedRoutes />
        <Footer />
      </BrowserRouter>
    </LanguageProvider>
  )
}
