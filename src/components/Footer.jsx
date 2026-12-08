import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { profile } from '../data/profile'
import TechText from './reactbits/TechText'
import './Footer.css'

function Footer() {
  const [time, setTime] = useState(new Date())
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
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
          {/* Top Brand Strip */}
          <div className="af-top">
            <span className="af-domain">imabdullah.xyz</span>
            <span className="af-tagline">Full stack engineering &amp; technical writing.</span>
          </div>

          {/* Architectural Spec Grid */}
          <div className="af-spec-grid">
            <div className="af-cell">
              <span className="af-label">Crafted by</span>
              <span className="af-val">@{profile.handle}</span>
            </div>
            <div className="af-cell">
              <span className="af-label">Local Time (PKT)</span>
              <span className="af-val af-mono">{formatTime(time)}</span>
            </div>
            <div className="af-cell">
              <span className="af-label">Status</span>
              <span className="af-val af-status">
                <span className="af-dot" aria-hidden="true" />
                Available
              </span>
            </div>
            <div className="af-cell">
              <span className="af-label">Theme</span>
              <button type="button" onClick={toggleTheme} className="af-link-btn">
                {theme === 'dark' ? 'Obsidian Dark' : 'Blueprint Light'} (D)
              </button>
            </div>
          </div>

          <div className="af-links-grid">
            <div className="af-links-col">
              <span className="af-label">Navigate</span>
              <nav className="af-nav" aria-label="Footer navigation">
                <Link to="/">Home</Link>
                <Link to="/blog">Blog</Link>
                <Link to="/projects">Projects</Link>
                <Link to="/about">About</Link>
                <Link to="/open-source">Open Source</Link>
                <Link to="/resume">Resume</Link>
                <Link to="/contact">Contact</Link>
              </nav>
            </div>

            <div className="af-links-col">
              <span className="af-label">Connect</span>
              <nav className="af-nav" aria-label="Social links">
                <a href={profile.socials.github} target="_blank" rel="noopener noreferrer">GitHub</a>
                <a href={profile.socials.x} target="_blank" rel="noopener noreferrer">X (Twitter)</a>
                <a href={profile.socials.email}>Email</a>
                <Link to="/links">Quick Links</Link>
              </nav>
            </div>

            <div className="af-links-col">
              <span className="af-label">Built With</span>
              <div className="af-stack-list">
                <span>react@18.2</span>
                <span>vite@6.4</span>
                <span>gsap@3.15</span>
                <span>lenis@1.3</span>
              </div>
            </div>
          </div>

          {/* Oversized Architectural Wordmark */}
          <div className="af-wordmark-wrap">
            <div className="af-wordmark-tech">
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
            <div className="af-ruler" aria-hidden="true">
              <span className="af-ruler-line" />
              <span className="af-ruler-label">860PX GRID</span>
              <span className="af-ruler-line" />
            </div>
          </div>

          {/* Bottom Legal / Copyright Bar */}
          <div className="af-bottom">
            <p className="af-copy">&copy; {new Date().getFullYear()} Abdullah. Built in Pakistan.</p>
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
