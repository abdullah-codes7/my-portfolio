import { useEffect, useRef, useState } from 'react'
import createGlobe from 'cobe'
import './TestimonialGlobe.css'

// Converted from the shadcn/TypeScript/Tailwind testimonial-globe component
// to this site's stack: plain JavaScript + CSS variables from index.css.
// Data shape per item: { id, quote, name, role, company, city, country, lat, lng, image, rating }

const THETA = 0.3
const GLOBE_RADIUS = 0.8

function toCartesian(lat, lng) {
  const la = (lat * Math.PI) / 180
  const lo = (lng * Math.PI) / 180 - Math.PI
  const c = Math.cos(la)
  return [-c * Math.cos(lo), Math.sin(la), c * Math.sin(lo)]
}

function project([x, y, z], phi) {
  const cp = Math.cos(phi)
  const sp = Math.sin(phi)
  const ct = Math.cos(THETA)
  const st = Math.sin(THETA)
  const radius = GLOBE_RADIUS * 1.05
  const sx = (cp * x + sp * z) * radius
  const sy = (sp * st * x + ct * y - cp * st * z) * radius
  const depth = -sp * ct * x + st * y + cp * ct * z
  return { x: (sx + 1) / 2, y: (1 - sy) / 2, depth }
}

function facingPhi(lng) {
  return (3 * Math.PI) / 2 - (lng * Math.PI) / 180
}

function nearestTurn(from, angle) {
  const tau = Math.PI * 2
  return angle + tau * Math.round((from - angle) / tau)
}

function Stars({ rating }) {
  if (!rating) return null
  return (
    <span className="tg-stars" role="img" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((k) => (
        <span key={k} className={k <= rating ? 'tg-star tg-star-on' : 'tg-star'}>
          ★
        </span>
      ))}
    </span>
  )
}

export default function TestimonialGlobe({ items = [], eyebrow, heading, caption }) {
  const [active, setActive] = useState(0)
  const [hover, setHover] = useState(false)
  const hostRef = useRef(null)
  const boxRef = useRef(null)
  const pinRefs = useRef([])
  const phiRef = useRef(items[0] ? facingPhi(items[0].lng) : 0)
  const targetRef = useRef(null)
  const dragRef = useRef(null)
  const activeRef = useRef(active)
  activeRef.current = active

  const count = items.length

  // Turn the globe to the active review.
  useEffect(() => {
    const item = items[active]
    if (item) targetRef.current = nearestTurn(phiRef.current, facingPhi(item.lng))
  }, [active, items])

  // Autoplay, paused on hover and for reduced motion.
  useEffect(() => {
    if (count < 2 || hover) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const id = window.setInterval(() => setActive((a) => (a + 1) % count), 3500)
    return () => window.clearInterval(id)
  }, [count, hover])

  useEffect(() => {
    const host = hostRef.current
    const box = boxRef.current
    if (!host || !box || count === 0) return undefined
    // cobe v2 wraps its canvas in its own div, so React owns only the host
    // and the canvas is created imperatively (same as the original component).
    // A JSX canvas sized with height:100% can collapse inside that wrapper
    // on some mobile browsers, leaving an invisible globe.
    const canvas = document.createElement('canvas')
    canvas.style.cssText = 'width:100%;height:100%;display:block'
    host.appendChild(canvas)

    let globe = null
    let raf = 0
    let size = box.clientWidth || 360
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const themeColors = () => {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark'
      return dark
        ? { dark: 1, mapBrightness: 8, baseColor: [0.45, 0.45, 0.52], glowColor: [0.38, 0.38, 0.46] }
        : { dark: 0, mapBrightness: 1.4, baseColor: [0.82, 0.81, 0.78], glowColor: [0.92, 0.91, 0.89] }
    }

    const placePins = () => {
      items.forEach((item, i) => {
        const el = pinRefs.current[i]
        if (!el) return
        const point = project(toCartesian(item.lat, item.lng), phiRef.current)
        const visible = point.depth > -0.15
        el.style.transform = `translate3d(${(point.x * size).toFixed(1)}px, ${(point.y * size).toFixed(1)}px, 0) translate(-50%, -50%) scale(${i === activeRef.current ? 1.25 : 1})`
        el.style.opacity = visible ? String(Math.max(0.65, Math.min(1, 0.7 + point.depth))) : '0'
        el.style.pointerEvents = visible ? 'auto' : 'none'
        el.style.zIndex = i === activeRef.current ? '3' : '2'
      })
    }

    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width: size,
        height: size,
        phi: phiRef.current,
        theta: THETA,
        diffuse: 1.2,
        mapSamples: 16000,
        markerColor: [0.15, 0.39, 0.92],
        markers: [], // photo pins already mark each city; cobe dots sat on faces
        ...themeColors(),
      })
    } catch {
      globe = null
    }

    const frame = () => {
      if (!dragRef.current) {
        if (targetRef.current !== null) {
          const diff = targetRef.current - phiRef.current
          phiRef.current += diff * 0.045
          if (Math.abs(diff) < 0.002) {
            phiRef.current = targetRef.current
            targetRef.current = null
          }
        } else if (!reduced && !hover) {
          phiRef.current += 0.0022
        }
      }
      globe?.update({ phi: phiRef.current, theta: THETA, width: size, height: size })
      placePins()
      raf = window.requestAnimationFrame(frame)
    }
    raf = window.requestAnimationFrame(frame)

    const resize = new ResizeObserver(() => {
      size = box.clientWidth || size
    })
    resize.observe(box)

    const themeObserver = new MutationObserver(() => globe?.update(themeColors()))
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    return () => {
      window.cancelAnimationFrame(raf)
      resize.disconnect()
      themeObserver.disconnect()
      globe?.destroy()
      host.replaceChildren()
    }
    // hover is read for the spin pause; recreating the globe on hover would flicker.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, count])

  if (count === 0) return null

  const item = items[Math.min(active, count - 1)]
  const rated = items.filter((i) => typeof i.rating === 'number')
  const avg = rated.length
    ? (rated.reduce((sum, i) => sum + i.rating, 0) / rated.length).toFixed(1)
    : null
  const countries = new Set(items.map((i) => i.country || i.city)).size
  const step = (delta) => setActive((a) => (((a + delta) % count) + count) % count)

  const onPointerDown = (event) => {
    dragRef.current = { x: event.clientX }
    targetRef.current = null
    event.currentTarget.setPointerCapture(event.pointerId)
  }
  const onPointerMove = (event) => {
    if (!dragRef.current || !boxRef.current) return
    const dx = event.clientX - dragRef.current.x
    dragRef.current.x = event.clientX
    phiRef.current += (dx / Math.max(boxRef.current.clientWidth, 1)) * Math.PI
  }
  const endDrag = () => {
    dragRef.current = null
  }

  return (
    <section
      className="tg-section"
      aria-label={heading || 'Testimonials'}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div className="tg-inner">
        <div
          ref={boxRef}
          className="tg-globe-box"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
        >
          {/* Fallback pattern: if WebGL fails in a browser (e.g. laptop Chrome
              with hardware acceleration off), the sphere still shows a globe
              grid instead of an empty ball. Sits under the cobe canvas. */}
          <svg className="tg-fallback" viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <clipPath id="tg-clip">
                <circle cx="50" cy="50" r="40" />
              </clipPath>
              <pattern id="tg-dots" width="4" height="4" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="0.7" fill="currentColor" />
              </pattern>
            </defs>
            <g clipPath="url(#tg-clip)">
              <rect x="10" y="10" width="80" height="80" fill="url(#tg-dots)" opacity="0.35" />
              <ellipse cx="50" cy="50" rx="40" ry="13" />
              <ellipse cx="50" cy="50" rx="40" ry="27" />
              <line x1="10" y1="50" x2="90" y2="50" />
              <ellipse cx="50" cy="50" rx="15" ry="40" />
              <ellipse cx="50" cy="50" rx="29" ry="40" />
              <line x1="50" y1="10" x2="50" y2="90" />
            </g>
          </svg>
          <div ref={hostRef} className="tg-canvas-host" aria-hidden="true" />
          {items.map((pin, i) => (
            <button
              key={pin.id}
              ref={(el) => {
                pinRefs.current[i] = el
              }}
              type="button"
              className={i === active ? 'tg-pin tg-pin-active' : 'tg-pin'}
              aria-label={`Show the review from ${pin.name}, ${pin.city}`}
              aria-current={i === active ? 'true' : undefined}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
            >
              {pin.image ? <img src={pin.image} alt="" draggable={false} /> : <span>{pin.name.charAt(0)}</span>}
            </button>
          ))}
        </div>

        <div className="tg-copy">
          {eyebrow && <p className="tg-eyebrow">{eyebrow}</p>}
          {heading && <h2 className="tg-heading">{heading}</h2>}
          {caption && <p className="tg-caption">{caption}</p>}
          <p className="tg-counters">
            <strong>{count}</strong> reviews
            {avg && (
              <>
                {' · '}
                <strong>★ {avg}</strong> average
              </>
            )}
            {' · '}
            <strong>{countries}</strong> {countries === 1 ? 'country' : 'countries'}
          </p>

          <figure className="tg-card" key={item.id}>
            <Stars rating={item.rating} />
            <blockquote className="tg-quote">
              <p>{item.quote}</p>
            </blockquote>
            <figcaption className="tg-person">
              {item.image && <img className="tg-avatar" src={item.image} alt="" />}
              <span className="tg-person-meta">
                <span className="tg-name">{item.name}</span>
                {(item.role || item.company) && (
                  <span className="tg-role">{[item.role, item.company].filter(Boolean).join(', ')}</span>
                )}
              </span>
              <span className="tg-city">
                {item.city}
                {item.country && <span className="tg-country">{item.country}</span>}
              </span>
            </figcaption>
          </figure>

          {count > 1 && (
            <div className="tg-nav">
              <button type="button" aria-label="Previous review" onClick={() => step(-1)}>
                ←
              </button>
              <span>
                {active + 1} / {count}
              </span>
              <button type="button" aria-label="Next review" onClick={() => step(1)}>
                →
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
