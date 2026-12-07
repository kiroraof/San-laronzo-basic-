import { Link } from 'react-router-dom'
import { ArrowUpRight, Sparkles } from 'lucide-react'
import { useLanguage } from '../context/useLanguage'
import { isChristmasSeason } from '../utils/christmasSeason'

const SNOWFLAKES = [
  { id: 1, left: '2%', size: 14, duration: '12s', delay: '-2s', opacity: 0.65, gold: false, char: '❄' },
  { id: 2, left: '6%', size: 9, duration: '15s', delay: '-9s', opacity: 0.75, gold: true, char: '✦' },
  { id: 3, left: '10%', size: 16, duration: '14s', delay: '-5s', opacity: 0.55, gold: false, char: '❅' },
  { id: 4, left: '14%', size: 10, duration: '17s', delay: '-12s', opacity: 0.7, gold: true, char: '•' },
  { id: 5, left: '18%', size: 13, duration: '13s', delay: '-3s', opacity: 0.6, gold: false, char: '❄' },
  { id: 6, left: '22%', size: 11, duration: '16s', delay: '-14s', opacity: 0.65, gold: true, char: '✦' },
  { id: 7, left: '26%', size: 17, duration: '11.5s', delay: '-7s', opacity: 0.5, gold: false, char: '❆' },
  { id: 8, left: '30%', size: 8, duration: '18s', delay: '-1s', opacity: 0.7, gold: true, char: '•' },
  { id: 9, left: '34%', size: 13, duration: '14.5s', delay: '-11s', opacity: 0.6, gold: false, char: '❄' },
  { id: 10, left: '38%', size: 11, duration: '15.5s', delay: '-4s', opacity: 0.75, gold: true, char: '✦' },
  { id: 11, left: '42%', size: 15, duration: '12.5s', delay: '-8s', opacity: 0.55, gold: false, char: '❅' },
  { id: 12, left: '46%', size: 9, duration: '17.5s', delay: '-15s', opacity: 0.65, gold: true, char: '•' },
  { id: 13, left: '50%', size: 14, duration: '13.5s', delay: '-6s', opacity: 0.6, gold: false, char: '❄' },
  { id: 14, left: '54%', size: 12, duration: '16.5s', delay: '-10s', opacity: 0.7, gold: true, char: '✦' },
  { id: 15, left: '58%', size: 16, duration: '12s', delay: '-3.5s', opacity: 0.5, gold: false, char: '❆' },
  { id: 16, left: '62%', size: 8, duration: '18.5s', delay: '-13s', opacity: 0.75, gold: true, char: '•' },
  { id: 17, left: '66%', size: 14, duration: '14s', delay: '-2.5s', opacity: 0.6, gold: false, char: '❄' },
  { id: 18, left: '70%', size: 11, duration: '15.5s', delay: '-9.5s', opacity: 0.7, gold: true, char: '✦' },
  { id: 19, left: '74%', size: 15, duration: '13s', delay: '-6.5s', opacity: 0.55, gold: false, char: '❅' },
  { id: 20, left: '78%', size: 9, duration: '17s', delay: '-11.5s', opacity: 0.65, gold: true, char: '•' },
  { id: 21, left: '82%', size: 13, duration: '14.5s', delay: '-4.5s', opacity: 0.6, gold: false, char: '❄' },
  { id: 22, left: '86%', size: 11, duration: '16s', delay: '-13.5s', opacity: 0.75, gold: true, char: '✦' },
  { id: 23, left: '90%', size: 16, duration: '12.5s', delay: '-7.5s', opacity: 0.5, gold: false, char: '❆' },
  { id: 24, left: '94%', size: 10, duration: '15s', delay: '-1.5s', opacity: 0.7, gold: true, char: '✦' },
  { id: 25, left: '98%', size: 13, duration: '13.5s', delay: '-8.5s', opacity: 0.6, gold: false, char: '❄' },
]

const GARLAND_LIGHTS = Array.from({ length: 30 }, (_, idx) => ({
  id: idx,
  delay: `${(idx % 6) * 0.4}s`,
  tone: idx % 4 === 0 ? 'is-ruby' : idx % 2 === 0 ? 'is-gold' : 'is-cream',
}))

function HangingOrnaments({ side }) {
  return (
    <div className={`christmas-ornaments christmas-ornaments-${side}`} aria-hidden="true">
      <svg viewBox="0 0 180 170" fill="none" className="christmas-ornaments-svg">
        {/* Pine & holly sprig at top corner */}
        <path
          d={
            side === 'left'
              ? 'M0 0 C38 8, 72 12, 118 4 M0 12 C34 22, 66 28, 96 18 M10 0 C22 24, 38 38, 60 44'
              : 'M180 0 C142 8, 108 12, 62 4 M180 12 C146 22, 114 28, 84 18 M170 0 C158 24, 142 38, 120 44'
          }
          stroke="#1f5c3a"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d={
            side === 'left'
              ? 'M14 6 L28 18 M34 8 L46 24 M54 10 L66 24 M74 9 L86 20 M24 22 L38 34'
              : 'M166 6 L152 18 M146 8 L134 24 M126 10 L114 24 M106 9 L94 20 M156 22 L142 34'
          }
          stroke="#2d7a4f"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Holly berries */}
        <circle cx={side === 'left' ? 32 : 148} cy="16" r="4" fill="#b8292f" />
        <circle cx={side === 'left' ? 40 : 140} cy="21" r="3.6" fill="#d4373e" />
        <circle cx={side === 'left' ? 30 : 150} cy="24" r="3.4" fill="#9e1f24" />

        {/* Hanging Ornament 1 (Long Gold Bauble) */}
        <g className="christmas-bauble-sway-1">
          <line
            x1={side === 'left' ? 46 : 134}
            y1="14"
            x2={side === 'left' ? 46 : 134}
            y2="96"
            stroke="#d8b772"
            strokeWidth="1.2"
          />
          <rect
            x={side === 'left' ? 41 : 129}
            y="94"
            width="10"
            height="6"
            rx="1.5"
            fill="#d8b772"
          />
          <circle
            cx={side === 'left' ? 46 : 134}
            cy="118"
            r="19"
            fill="url(#goldBaubleGrad)"
            stroke="#f2d99b"
            strokeWidth="1"
          />
          <path
            d={
              side === 'left'
                ? 'M36 112 Q46 122 56 112'
                : 'M124 112 Q134 122 144 112'
            }
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="1.4"
            fill="none"
          />
          <circle
            cx={side === 'left' ? 40 : 128}
            cy="111"
            r="3"
            fill="rgba(255,255,255,0.55)"
          />
        </g>

        {/* Hanging Ornament 2 (Ruby Bauble) */}
        <g className="christmas-bauble-sway-2">
          <line
            x1={side === 'left' ? 92 : 88}
            y1="10"
            x2={side === 'left' ? 92 : 88}
            y2="62"
            stroke="#d8b772"
            strokeWidth="1.1"
          />
          <rect
            x={side === 'left' ? 88 : 84}
            y="60"
            width="8"
            height="5"
            rx="1.5"
            fill="#d8b772"
          />
          <circle
            cx={side === 'left' ? 92 : 88}
            cy="78"
            r="14"
            fill="url(#rubyBaubleGrad)"
            stroke="#e88a8e"
            strokeWidth="0.9"
          />
          <circle
            cx={side === 'left' ? 87 : 83}
            cy="73"
            r="2.4"
            fill="rgba(255,255,255,0.5)"
          />
        </g>

        {/* Hanging Gold Star */}
        <g className="christmas-bauble-sway-3">
          <line
            x1={side === 'left' ? 128 : 52}
            y1="4"
            x2={side === 'left' ? 128 : 52}
            y2="42"
            stroke="#d8b772"
            strokeWidth="1"
          />
          <polygon
            points={
              side === 'left'
                ? '128,38 131,46 140,46 133,51 135,59 128,54 121,59 123,51 116,46 125,46'
                : '52,38 55,46 64,46 57,51 59,59 52,54 45,59 47,51 40,46 49,46'
            }
            fill="#e2c27a"
            stroke="#fff3cf"
            strokeWidth="0.8"
          />
        </g>

        <defs>
          <radialGradient id="goldBaubleGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#fff0be" />
            <stop offset="55%" stopColor="#c9a45c" />
            <stop offset="100%" stopColor="#7d5c1e" />
          </radialGradient>
          <radialGradient id="rubyBaubleGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#f0686e" />
            <stop offset="55%" stopColor="#a81d24" />
            <stop offset="100%" stopColor="#5e0d11" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  )
}

export default function ChristmasOverlay() {
  const { t } = useLanguage()

  if (!isChristmasSeason()) return null

  return (
    <>
      <div className="christmas-greeting-bar" role="region" aria-label="Feestdagen">
        <div className="container christmas-greeting-inner">
          <span className="christmas-greeting-text">
            <span className="christmas-tree-emoji" aria-hidden="true">
              🎄
            </span>
            <Sparkles size={14} strokeWidth={1.8} className="christmas-greeting-icon" />
            {t.common.christmasBanner}
            <Sparkles size={14} strokeWidth={1.8} className="christmas-greeting-icon" />
          </span>
          <Link className="christmas-greeting-link" to="/kerstmenu">
            {t.common.christmasBannerLink} <ArrowUpRight size={13} strokeWidth={2} />
          </Link>
        </div>
      </div>

      <div className="christmas-garland" aria-hidden="true">
        <div className="christmas-garland-wire" />
        {GARLAND_LIGHTS.map((light) => (
          <span
            key={light.id}
            className={`christmas-bulb ${light.tone}`}
            style={{ animationDelay: light.delay }}
          />
        ))}
      </div>

      <HangingOrnaments side="left" />
      <HangingOrnaments side="right" />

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
