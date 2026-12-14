import { useEffect, useRef, useState } from 'react'
import DrawnArrow from './DrawnArrow'
import './DoodleArrow.css'

export default function DoodleArrow({
  label,
  variant = 'watch',
  className = '',
  labelPosition = 'after',
  width = '5rem',
  delay = 0,
}) {
  const ref = useRef(null)
  const [drawn, setDrawn] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return undefined

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setDrawn(true)
      return undefined
    }

    if (typeof IntersectionObserver === 'undefined') {
      setDrawn(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true)
          observer.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <span
      ref={ref}
      className={`doodle-arrow doodle-arrow--${variant} ${drawn ? 'is-drawn' : ''} ${className}`.trim()}
      style={{ '--doodle-width': width, '--doodle-delay': `${delay}ms` }}
      aria-hidden="true"
    >
      {labelPosition === 'before' && label && (
        <span className="doodle-arrow-label">{label}</span>
      )}
      <DrawnArrow className="doodle-arrow-svg" flip />
      {labelPosition !== 'before' && label && (
        <span className="doodle-arrow-label">{label}</span>
      )}
    </span>
  )
}
