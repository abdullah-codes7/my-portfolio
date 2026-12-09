import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { profile } from '../data/profile'
import TechText from './reactbits/TechText'
import Signature from './Signature'
import './Footer.css'

const STACK = [
  ['react', '18.2'],
  ['vite', '6.4'],
  ['gsap', '3.15'],
  ['lenis', '1.3'],
]

const INSPIRED = [
  { label: 'chanhdai.com', href: 'https://chanhdai.com' },
  { label: 'reactbits.dev', href: 'https://reactbits.dev' },
  { label: 'Tailwind CSS' },
  { label: 'Vercel' },
  { label: 'Apple' },
  { label: 'Evil Charts' },
]

function Field({ label, span = false, children }) {
  return (
    <div className={`af-field${span ? ' af-field--span' : ''}`}>
      <dt className="af-label">{label}</dt>
      <dd className="af-value">{children}</dd>
    </div>
  )
}

function Footer() {
  const [time, setTime] = useState(new Date())
  const [wordmarkWidth, setWordmarkWidth] = useState(0)
  const wordmarkRef = useRef(null)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    const node = wordmarkRef.current
    if (!node) return undefined
    const ro = new ResizeObserver(([entry]) => {
      setWordmarkWidth(Math.round(entry.contentRect.width))
    })
    ro.observe(node)
    return () => ro.disconnect()
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
      timeZone: profile.timezone,
    })
  }

  return (
    <footer className="arch-footer">
      <div className="arch-band">
        <div className="arch-shell">
          <div className="af-stripe" aria-hidden="true" />

          <div className="af-brand-row">
            <span className="af-brand-mark">imabdullah.xyz</span>
            <span className="af-brand-sub">{profile.title}</span>
          </div>

          <dl className="af-grid">
            <Field label="Crafted by">
              <a
                href={profile.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                className="af-link"
              >
                @{profile.handle}
              </a>
            </Field>
            <Field label="Local time (PKT)">
              <span className="af-mono">{formatTime(time)}</span>
            </Field>
            <Field label="Build">
              <span className="af-mono">vite@6.4</span>
            </Field>
            <Field label="Status">
              <span className="af-status">
                <span className="af-dot" aria-hidden="true" />
                {profile.availability}
              </span>
            </Field>

            <Field label="Source code">
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="af-link af-ext"
              >
                GitHub
                <ArrowUpRight size={11} aria-hidden="true" />
              </a>
            </Field>
            <Field label="License">MIT</Field>
            <Field label="Typeface">Space Grotesk</Field>
            <Field label="Theme">
              <button type="button" onClick={toggleTheme} className="af-link af-link-btn">
                {theme === 'dark' ? 'Obsidian Dark' : 'Paper Light'} (D)
              </button>
            </Field>

            <Field label="Stack" span>
              <ul className="af-stack">
                {STACK.map(([name, version]) => (
                  <li key={name}>
                    {name}@{version}
                  </li>
                ))}
              </ul>
            </Field>

            <Field label="Inspired by" span>
              <ul className="af-inspired-list">
                {INSPIRED.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="af-link af-ext"
                      >
                        {item.label}
                        <ArrowUpRight size={10} aria-hidden="true" />
                      </a>
                    ) : (
                      item.label
                    )}
                  </li>
                ))}
              </ul>
            </Field>

            <Field label="Links" span>
              <div className="af-link-cols">
                <div>
                  <span className="af-sub-label">Navigate</span>
                  <ul>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/blog">Blog</Link></li>
                    <li><Link to="/projects">Projects</Link></li>
                    <li><Link to="/about">About</Link></li>
                  </ul>
                </div>
                <div>
                  <span className="af-sub-label">More</span>
                  <ul>
                    <li><Link to="/open-source">Open Source</Link></li>
                    <li><Link to="/resume">Resume</Link></li>
                    <li><Link to="/contact">Contact</Link></li>
                  </ul>
                </div>
                <div>
                  <span className="af-sub-label">Connect</span>
                  <ul>
                    <li>
                      <a href={profile.socials.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                    </li>
                    <li>
                      <a href={profile.socials.x} target="_blank" rel="noopener noreferrer">X (Twitter)</a>
                    </li>
                    <li><a href={profile.socials.email}>Email</a></li>
                    <li><Link to="/links">Quick Links</Link></li>
                  </ul>
                </div>
              </div>
            </Field>

            <Field label="Approved by" span>
              <div className="af-approved">
                <Signature className="af-signature" />
              </div>
            </Field>
          </dl>

          <div className="af-wordmark-wrap">
            <div className="af-wordmark-tech" ref={wordmarkRef}>
              <TechText
                text="ABDULLAH"
                fontWeight={700}
                fontSize={280}
                letterSpacing={0.02}
                align="center"
                reveal="letter"
                specks={10}
                intro="none"
                sweep={false}
                selection
                labels
                draggable
                clickKick
                guides={false}
              />
            </div>
            <div className="af-dimension" aria-hidden="true">
              <span className="af-dim-ext af-dim-ext--l" />
              <span className="af-dim-ext af-dim-ext--r" />
              <span className="af-dim-arrow af-dim-arrow--l" />
              <span className="af-dim-rule" />
              <span className="af-dim-value">{wordmarkWidth || 860}</span>
              <span className="af-dim-rule" />
              <span className="af-dim-arrow af-dim-arrow--r" />
            </div>
          </div>

          <div className="af-bottom">
            <p className="af-copy">&copy; {new Date().getFullYear()} Abdullah. Built in Pakistan.</p>
            <span className="af-inspired">
              Inspired by{' '}
              <a href="https://chanhdai.com" target="_blank" rel="noopener noreferrer">
                chanhdai.com
              </a>
            </span>
            <button type="button" className="af-top-btn" onClick={scrollToTop} aria-label="Back to top">
              <span>Top</span>
              <ArrowUp size={13} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
