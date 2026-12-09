import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './Signature.css'

const PEN_ANGLE = 45
const PEN_LIFT = 10

export default function Signature({ className = '' }) {
  const rootRef = useRef(null)
  const svgRef = useRef(null)
  const textRef = useRef(null)
  const maskRef = useRef(null)
  const penRef = useRef(null)
  const tlRef = useRef(null)
  const playedRef = useRef(false)

  useEffect(() => {
    const root = rootRef.current
    const svg = svgRef.current
    const text = textRef.current
    const maskRect = maskRef.current
    const pen = penRef.current
    if (!root || !svg || !text || !maskRect || !pen) return undefined

    let cancelled = false
    let io = null
    let onClick = null
    let retries = 0

    const setup = () => {
      if (cancelled) return
      let box
      try {
        box = text.getBBox()
      } catch {
        box = null
      }
      if (!box || !box.width) {
        if (retries++ < 12 && !cancelled) window.setTimeout(setup, 200)
        return
      }

      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
      const startX = box.x - 6
      const endX = box.x + box.width + 6
      const baselineY = box.y + box.height

      const setPen = (x, lift = 0) => {
        const angle = (PEN_ANGLE * Math.PI) / 180
        const dx = lift * Math.sin(angle)
        const dy = -lift * Math.cos(angle)
        pen.setAttribute(
          'transform',
          `translate(${x + dx} ${baselineY + dy}) rotate(${PEN_ANGLE})`
        )
      }

      const reset = () => {
        gsap.set(maskRect, { attr: { x: startX, width: 0 } })
        gsap.set(pen, { opacity: 0 })
        setPen(startX, PEN_LIFT)
      }

      const fade = () => {
        reset()
        gsap.set(maskRect, { attr: { x: startX, width: endX - startX } })
        gsap.fromTo(svg, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: 'power1.out' })
      }

      const draw = () => {
        tlRef.current?.kill()
        reset()
        const state = { x: startX, lift: PEN_LIFT }
        const tl = gsap.timeline()
        tl.to(
          state,
          {
            lift: 0,
            duration: 0.15,
            ease: 'power2.out',
            onUpdate: () => setPen(state.x, state.lift),
          },
          0
        )
        tl.to(pen, { opacity: 1, duration: 0.12 }, 0)
        tl.to(
          state,
          {
            x: endX,
            duration: 1.9,
            ease: 'power2.inOut',
            onUpdate: () => {
              maskRect.setAttribute('x', String(startX))
              maskRect.setAttribute('width', String(Math.max(0, state.x - startX)))
              setPen(state.x, state.lift)
            },
          },
          0.12
        )
        tl.to(
          state,
          {
            lift: PEN_LIFT,
            duration: 0.2,
            ease: 'power2.in',
            onUpdate: () => setPen(state.x, state.lift),
          },
          '>-0.05'
        )
        tl.to(pen, { opacity: 0, duration: 0.2 }, '>-0.15')
        tlRef.current = tl
      }

      const play = () => {
        if (reduced) fade()
        else draw()
      }

      reset()

      io = new IntersectionObserver(
        (entries) => {
          if (entries[0].isIntersecting && !playedRef.current) {
            playedRef.current = true
            play()
          }
        },
        { threshold: 0.6, rootMargin: '0px 0px -96px 0px' }
      )
      io.observe(root)

      onClick = () => {
        playedRef.current = true
        play()
      }
      root.addEventListener('click', onClick)
    }

    if (document.fonts?.ready) {
      document.fonts.ready.then(setup).catch(setup)
    } else {
      setup()
    }

    return () => {
      cancelled = true
      io?.disconnect()
      if (onClick) root.removeEventListener('click', onClick)
      tlRef.current?.kill()
    }
  }, [])

  return (
    <button
      type="button"
      ref={rootRef}
      className={`signature ${className}`.trim()}
      aria-label="Sign again"
      title="Sign again"
    >
      <svg
        ref={svgRef}
        className="signature-svg"
        viewBox="0 0 170 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        overflow="visible"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <defs>
          <mask
            id="signature-mask"
            maskUnits="userSpaceOnUse"
            maskContentUnits="userSpaceOnUse"
            x="-20"
            y="-30"
            width="280"
            height="140"
          >
            <rect ref={maskRef} x="0" y="-30" width="0" height="140" fill="#fff" />
          </mask>
        </defs>

        <text ref={textRef} className="signature-text" x="10" y="52" mask="url(#signature-mask)">
          Abdullah
        </text>

        <g ref={penRef} className="signature-pen">
          <path d="M-4 -26V-56Q-4 -58 -2 -58H2Q4 -58 4 -56V-26Z" />
          <path className="signature-pen-ring" d="M-4.5 -22H4.5V-26H-4.5Z" />
          <path d="M-3.5 -10H3.5V-22H-3.5Z" />
          <path d="M-1.2 -4L-3.5 -10H3.5L1.2 -4Z" />
          <path d="M0 0V-4" />
        </g>
      </svg>
      <span className="signature-sr">Sign again</span>
    </button>
  )
}
