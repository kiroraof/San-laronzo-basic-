import { useEffect } from 'react'
import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'

export default function About() {
  useEffect(() => { document.title = 'Over ons | San Lorenzo' }, [])

  return (
    <main>
      <header className="page-hero about-hero">
        <motion.div className="page-hero-image" initial={{ scale: 1.06 }} animate={{ scale: 1 }} transition={{ duration: 1.3 }}><img src="/image/8190ea0b-c061-404e-a082-24d672309d56.jfif" alt="De gastvrije sfeer bij San Lorenzo" /></motion.div>
        <div className="page-hero-shade" />
        <motion.div className="page-hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.8 }}><p className="eyebrow light">Ons verhaal</p><h1>Italiaans van aard</h1><p>Gastvrij, warm en altijd samen.</p></motion.div>
      </header>

      <section className="story-section">
        <AnimatedSection className="story-label"><p className="eyebrow">San Lorenzo</p><span>Van huiselijke tafels naar Nederland</span></AnimatedSection>
        <AnimatedSection className="story-copy" delay={0.08}><h2>Wij geloven in het langzame moment.</h2><p>In het klinken van het glas, een bord dat rondgaat en gesprekken die langer duren dan gepland. Ons verhaal begint bij Italiaanse gastvrijheid en groeit aan tafel.</p></AnimatedSection>
      </section>

      <section className="image-story">
        <AnimatedSection className="image-story-main"><img src="/image/6be98f22-bff8-41d9-b840-bd3109886b4d.jpg" alt="Een rijkelijk gedekte tafel" loading="lazy" /></AnimatedSection>
        <AnimatedSection className="image-story-note" delay={0.12}><p className="eyebrow">Ervaring</p><h2>Rust in de details.</h2><p>Van zachte verlichting tot zorgvuldig gepresenteerde gerechten: alles heeft één doel — uw avond onvergetelijk maken.</p></AnimatedSection>
      </section>

      <section className="values-section">
        {[['01', 'Gastvrijheid', 'Iedere gast is welkom als oud vertrouwd gezelschap.'], ['02', 'Eenvoud', 'Goede ingrediënten hebben weinig nodig behalve zorg en aandacht.'], ['03', 'Samen', 'Het mooiste aan eten is wie er tegenover u zit.']].map(([number, title, text], index) => (
          <AnimatedSection className="value-card" delay={index * 0.1} key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></AnimatedSection>
        ))}
      </section>

      <section className="image-strip">
        <AnimatedSection><img src="/image/6fedec89-f64c-4f99-a64d-b7dcc721483d.jfif" alt="Voorbeeld van Italiaanse keuken" loading="lazy" /></AnimatedSection>
        <AnimatedSection delay={0.08}><img src="/image/840efd2d-837b-4dc2-85d0-d66320759e0c.jfif" alt="Voorbeeld van de restaurantervaring" loading="lazy" /></AnimatedSection>
      </section>
    </main>
  )
}
