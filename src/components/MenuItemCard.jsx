import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { getDishImage, pickLang } from '../data/menuData'

export default function MenuItemCard({ item, categoryEyebrow, index = 0, onSelect }) {
  const reduceMotion = useReducedMotion()
  const { lang, t } = useLanguage()
  const imageSrc = getDishImage(item)
  const dishName = pickLang(item.name, lang)
  const dishDesc = pickLang(item.description, lang)

  return (
    <motion.article
      className="dish-card"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.06 }}
    >
      <div className="dish-card-media">
        <img src={imageSrc} alt={dishName} loading="lazy" />
      </div>

      <div className="dish-card-body">
        <span className="dish-card-eyebrow">{categoryEyebrow}</span>
        <h3 className="dish-card-title">{dishName}</h3>
        <p className="dish-card-desc">{dishDesc}</p>

        <div className="dish-card-footer">
          <span className="dish-card-price">{item.price}</span>
          <button
            type="button"
            className="dish-card-action"
            onClick={() => onSelect?.(item)}
          >
            {t.common.viewDish} <ArrowUpRight size={14} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </motion.article>
  )
}
