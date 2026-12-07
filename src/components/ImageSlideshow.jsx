import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'

export default function ImageSlideshow({
  images,
  intervalMs = 5000,
  className = '',
  showControls = false,
  showDots = false,
  dotsClassName = '',
  showFullImage = false,
  onExpand,
  expandLabel,
}) {
  const [index, setIndex] = useState(0)
  const [resetTick, setResetTick] = useState(0)
  const count = images?.length || 0

  useEffect(() => {
    if (count <= 1) return undefined
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % count)
    }, intervalMs)
    return () => window.clearInterval(timer)
  }, [count, intervalMs, resetTick])

  const safeIndex = count > 0 ? index % count : 0
  const current = count > 0 ? images[safeIndex] : null

  // Preload the next image so transitions are instant with no flash
  useEffect(() => {
    if (count <= 1) return
    const nextImg = new window.Image()
    nextImg.src = images[(safeIndex + 1) % count].src
  }, [count, images, safeIndex])

  const goTo = useCallback(
    (nextIndex) => {
      if (count <= 1) return
      setIndex(((nextIndex % count) + count) % count)
      setResetTick((tick) => tick + 1)
    },
    [count],
  )

  if (!current) return null

  return (
    <div className={`slideshow ${className}`}>
      <AnimatePresence initial={false} mode="sync">
        {showFullImage ? (
          <motion.div
            key={current.src}
            className="slideshow-slide"
            initial={{ x: '100%', opacity: 0.85 }}
            animate={{ x: '0%', opacity: 1 }}
            exit={{ x: '-100%', opacity: 0.85 }}
            transition={{ duration: 0.85, ease: [0.4, 0, 0.2, 1] }}
          >
            <img
              src={current.src}
              alt=""
              aria-hidden="true"
              className="slideshow-bg-blur"
            />
            <img
              src={current.src}
              alt={current.alt || ''}
              className="slideshow-img slideshow-img-contain"
              style={
                current.objectPosition
                  ? { objectPosition: current.objectPosition }
                  : undefined
              }
            />
          </motion.div>
        ) : (
          <motion.img
            key={current.src}
            src={current.src}
            alt={current.alt || ''}
            className="slideshow-img"
            style={
              current.objectPosition
                ? { objectPosition: current.objectPosition }
                : undefined
            }
            initial={{ x: '100%', opacity: 0.85 }}
            animate={{ x: '0%', opacity: 1 }}
            exit={{ x: '-100%', opacity: 0.85 }}
            transition={{ duration: 0.85, ease: [0.4, 0, 0.2, 1] }}
          />
        )}
      </AnimatePresence>

      {onExpand && (
        <button
          type="button"
          className="slideshow-expand-btn"
          onClick={() => onExpand(current, safeIndex)}
          aria-label={expandLabel || 'Enlarge photo'}
        >
          <Expand size={15} />
        </button>
      )}

      {showControls && count > 1 && (
        <>
          <button
            type="button"
            className="slideshow-arrow slideshow-arrow-prev"
            onClick={() => goTo(safeIndex - 1)}
            aria-label="Previous photo"
          >
            <ChevronLeft size={18} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            className="slideshow-arrow slideshow-arrow-next"
            onClick={() => goTo(safeIndex + 1)}
            aria-label="Next photo"
          >
            <ChevronRight size={18} strokeWidth={1.75} />
          </button>
        </>
      )}

      {(showDots || showControls) && count > 1 && (
        <div className={`slideshow-dots ${dotsClassName}`} role="tablist" aria-label="Slides">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              role="tab"
              aria-selected={i === safeIndex}
              aria-label={`Slide ${i + 1}`}
              className={`slideshow-dot ${i === safeIndex ? 'active' : ''}`}
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      )}
    </div>
  )
}
