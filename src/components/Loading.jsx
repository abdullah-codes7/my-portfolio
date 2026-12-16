import { useState, useEffect } from 'react'
import './Loading.css'

const GREETINGS = ['Hello', 'السلام علیکم', 'Hola', 'Bonjour', 'こんにちは', 'Ciao', '안녕하세요', 'Olá']

function Loading({ onComplete }) {
  const [phase, setPhase] = useState('loading')
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const cycle = setInterval(() => setIndex((i) => (i + 1) % GREETINGS.length), 260)
    const t1 = setTimeout(() => setPhase('split'), 1650)
    const t2 = setTimeout(() => setPhase('reveal'), 2050)
    const t3 = setTimeout(() => {
      setPhase('done')
      try { sessionStorage.setItem('_pv', '1') } catch (_) {}
      onComplete()
    }, 2550)
    return () => { clearInterval(cycle); clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onComplete])

  if (phase === 'done') return null

  return (
    <div className={`loading-screen phase-${phase}`}>
      <div className="loading-grain" aria-hidden="true"></div>

      <div className="loading-name" aria-label="Hello">
        <span key={index} className="loading-greeting">{GREETINGS[index]}</span>
      </div>

      <div className="loading-split-line"></div>

      <div className="loading-bottom">
        <div className="loading-progress-track">
          <div className="loading-progress-fill"></div>
        </div>
      </div>

      <div className="loading-curtain">
        <div className="loading-curtain-left"></div>
        <div className="loading-curtain-right"></div>
      </div>
    </div>
  )
}

export default Loading
