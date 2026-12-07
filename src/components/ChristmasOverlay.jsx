import { Link } from 'react-router-dom'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { isChristmasSeason } from '../utils/christmasSeason'

const SNOWFLAKES = [
  { id: 1, left: '3%', size: 12, duration: '13s', delay: '-2s', opacity: 0.55, gold: false, char: '❄' },
  { id: 2, left: '8%', size: 8, duration: '16s', delay: '-9s', opacity: 0.65, gold: true, char: '✦' },
  { id: 3, left: '13%', size: 14, duration: '15s', delay: '-5s', opacity: 0.45, gold: false, char: '❅' },
  { id: 4, left: '18%', size: 9, duration: '18s', delay: '-12s', opacity: 0.6, gold: true, char: '•' },
  { id: 5, left: '23%', size: 13, duration: '14s', delay: '-3s', opacity: 0.5, gold: false, char: '❄' },
  { id: 6, left: '28%', size: 10, duration: '17s', delay: '-14s', opacity: 0.55, gold: true, char: '✦' },
  { id: 7, left: '33%', size: 15, duration: '12s', delay: '-7s', opacity: 0.4, gold: false, char: '❆' },
  { id: 8, left: '38%', size: 8, duration: '19s', delay: '-1s', opacity: 0.6, gold: true, char: '•' },
  { id: 9, left: '43%', size: 12, duration: '15s', delay: '-11s', opacity: 0.5, gold: false, char: '❄' },
  { id: 10, left: '48%', size: 10, duration: '16s', delay: '-4s', opacity: 0.65, gold: true, char: '✦' },
  { id: 11, left: '53%', size: 14, duration: '13s', delay: '-8s', opacity: 0.45, gold: false, char: '❅' },
  { id: 12, left: '58%', size: 9, duration: '18s', delay: '-15s', opacity: 0.55, gold: true, char: '•' },
  { id: 13, left: '63%', size: 13, duration: '14s', delay: '-6s', opacity: 0.5, gold: false, char: '❄' },
  { id: 14, left: '68%', size: 11, duration: '17s', delay: '-10s', opacity: 0.6, gold: true, char: '✦' },
  { id: 15, left: '73%', size: 15, duration: '12.5s', delay: '-3.5s', opacity: 0.4, gold: false, char: '❆' },
  { id: 16, left: '78%', size: 8, duration: '19s', delay: '-13s', opacity: 0.65, gold: true, char: '•' },
  { id: 17, left: '83%', size: 13, duration: '15s', delay: '-2.5s', opacity: 0.5, gold: false, char: '❄' },
  { id: 18, left: '88%', size: 10, duration: '16.5s', delay: '-9.5s', opacity: 0.6, gold: true, char: '✦' },
  { id: 19, left: '93%', size: 14, duration: '13.5s', delay: '-6.5s', opacity: 0.45, gold: false, char: '❅' },
  { id: 20, left: '97%', size: 9, duration: '17.5s', delay: '-11.5s', opacity: 0.55, gold: true, char: '•' },
]

const GARLAND_LIGHTS = Array.from({ length: 24 }, (_, idx) => ({
  id: idx,
  delay: `${(idx % 6) * 0.45}s`,
  warm: idx % 3 !== 0,
}))

export default function ChristmasOverlay() {
  const { t } = useLanguage()

  if (!isChristmasSeason()) return null

  return (
    <>
      <div className="christmas-greeting-bar" role="region" aria-label="Feestdagen">
        <div className="container christmas-greeting-inner">
          <span className="christmas-greeting-text">
            <Sparkles size={14} strokeWidth={1.8} className="christmas-greeting-icon" />
            {t.common.christmasBanner}
          </span>
          <Link className="christmas-greeting-link" to="/kerstmenu">
            {t.common.christmasBannerLink} <ArrowUpRight size={13} strokeWidth={2} />
          </Link>
        </div>
      </div>

      <div className="christmas-garland" aria-hidden="true">
        {GARLAND_LIGHTS.map((light) => (
          <span
            key={light.id}
            className={`christmas-bulb ${light.warm ? 'is-gold' : 'is-cream'}`}
            style={{ animationDelay: light.delay }}
          />
        ))}
      </div>

      <div className="christmas-snow-layer" aria-hidden="true">
        {SNOWFLAKES.map((flake) => (
          <span
            key={flake.id}
            className={`christmas-flake ${flake.gold ? 'is-gold' : ''}`}
            style={{
              left: flake.left,
              fontSize: `${flake.size}px`,
              animationDuration: flake.duration,
              animationDelay: flake.delay,
              '--flake-opacity': flake.opacity,
            }}
          >
            {flake.char}
          </span>
        ))}
      </div>
    </>
  )
}
