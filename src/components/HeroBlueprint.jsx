import { useEffect, useRef } from 'react'
import { profile } from '../data/profile'
import './HeroBlueprint.css'

export default function HeroBlueprint() {
  const rootRef = useRef(null)
  const figureRef = useRef(null)
  const rafRef = useRef(0)
  const targetRef = useRef({ x: 34, y: 54 })

  useEffect(() => {
    const root = rootRef.current
    const figure = figureRef.current
    if (!root || !figure) return undefined

    const apply = () => {
      rafRef.current = 0
      figure.style.setProperty('--mx', `${targetRef.current.x}%`)
      figure.style.setProperty('--my', `${targetRef.current.y}%`)
    }

    const onMove = (event) => {
      if (event.pointerType === 'touch') return
      const rect = figure.getBoundingClientRect()
      const x = ((event.clientX - rect.left) / rect.width) * 100
      const y = ((event.clientY - rect.top) / rect.height) * 100
      targetRef.current = {
        x: Math.max(-24, Math.min(124, x)),
        y: Math.max(-24, Math.min(124, y)),
      }
      if (!rafRef.current) rafRef.current = requestAnimationFrame(apply)
    }

    const onLeave = () => {
      targetRef.current = { x: 34, y: 54 }
      if (!rafRef.current) rafRef.current = requestAnimationFrame(apply)
    }

    root.addEventListener('pointermove', onMove, { passive: true })
    root.addEventListener('pointerleave', onLeave, { passive: true })
    apply()

    return () => {
      root.removeEventListener('pointermove', onMove)
      root.removeEventListener('pointerleave', onLeave)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <div className="ah-blueprint" ref={rootRef}>
      <div className="ah-bp-grid" aria-hidden="true" />
      <div className="ah-bp-corners" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="ah-bp-figure" ref={figureRef} aria-hidden="true">
        <span className="ah-bp-a ah-bp-a--hatch">A</span>
        <span className="ah-bp-a ah-bp-a--fill">A</span>
        <span className="ah-bp-a ah-bp-a--outline">A</span>
        <span className="ah-bp-dim ah-bp-dim--w">
          <em>W 640</em>
        </span>
        <span className="ah-bp-dim ah-bp-dim--h">
          <em>H 320</em>
        </span>
      </div>

      <div className="ah-bp-meta">
        <span className="ah-bp-eyebrow">Fig. 01 — Identity</span>
        <span className="ah-bp-name">{profile.name}</span>
        <span className="ah-bp-role">Full Stack Developer / AEO</span>
        <span className="ah-bp-coord">33.6844° N, 73.0479° E</span>
        <span className="ah-bp-status">
          <span className="ah-bp-dot" aria-hidden="true" />
          {profile.availability}
        </span>
      </div>

      <div className="ah-bp-foot" aria-hidden="true">
        <span>SCALE 1:1</span>
        <span className="ah-bp-scale" />
        <span>860 GRID</span>
      </div>

      <div className="ah-bp-scan" aria-hidden="true" />
    </div>
  )
}
