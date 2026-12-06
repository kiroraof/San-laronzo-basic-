import { motion, useReducedMotion } from 'framer-motion'

export default function MenuItemCard({ item, index = 0 }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article className="menu-card" initial={reduceMotion ? false : { opacity: 0, y: 24 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.65, delay: (index % 3) * 0.08 }}>
      <div className="menu-card-image">
        {item.image ? <img src={item.image} alt={item.name} loading="lazy" /> : <div className="image-placeholder">Afbeelding volgt</div>}
      </div>
      <div className="menu-card-body">
        <div className="menu-card-heading">
          <h3>{item.name}</h3>
          <span>{item.price}</span>
        </div>
        <p>{item.description}</p>
        {item.isSample && <small>Voorbeeld — later te vervangen</small>}
      </div>
    </motion.article>
  )
}
