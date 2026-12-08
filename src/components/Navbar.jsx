import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Search, Sun, Moon, Sparkles, Menu, X } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { profile } from '../data/profile'
import './Navbar.css'

function Navbar({ onOpenCommandMenu, onOpenChat }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const navItems = [
    { label: 'Blog', path: '/blog' },
    { label: 'Projects', path: '/projects' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ]

  const isActive = (path) => {
    if (path === '/blog') return location.pathname.startsWith('/blog')
    if (path === '/projects') return location.pathname.startsWith('/projects')
    return location.pathname === path
  }

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          {/* Geometric AB Monogram */}
          <Link to="/" className="site-brand" aria-label="Abdullah Home">
            <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <rect x="1" y="1" width="26" height="26" rx="4" stroke="currentColor" strokeOpacity="0.25" />
              <path
                d="M7 20L12.2 8H14.3L19.5 20H17.1L15.9 17.1H10.6L9.4 20H7ZM11.3 15.2H15.2L13.25 10.4L11.3 15.2Z"
                fill="currentColor"
              />
              <circle cx="21.5" cy="8.5" r="2" fill="var(--accent)" />
            </svg>
            <span className="site-brand-name">abdullah</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="site-nav" aria-label="Primary">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`site-nav-link ${isActive(item.path) ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Utility Actions */}
          <div className="site-utils">
            <button
              type="button"
              className="site-cmd-btn"
              onClick={onOpenCommandMenu}
              aria-label="Open command menu"
              title="Command Menu (Ctrl+K)"
            >
              <Search size={13} aria-hidden="true" />
              <span className="site-cmd-text">Search</span>
              <kbd className="site-kbd">⌘K</kbd>
            </button>

            <button
              type="button"
              className="site-icon-btn"
              onClick={onOpenChat}
              aria-label="Ask AI Assistant"
              title="Ask AI Assistant"
            >
              <Sparkles size={15} aria-hidden="true" />
            </button>

            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="site-icon-btn site-github-link"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>

            <button
              type="button"
              className="site-icon-btn"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              title="Toggle theme [D]"
            >
              {theme === 'dark' ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />}
            </button>

            <button
              type="button"
              className="site-icon-btn site-mobile-toggle"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <div className="mobile-drawer-backdrop" onClick={() => setMenuOpen(false)} />
          <nav className="mobile-drawer-panel">
            <div className="mobile-drawer-links">
              <Link to="/" className={`mobile-drawer-link ${location.pathname === '/' ? 'active' : ''}`}>
                <span>Home</span>
                <span className="mobile-drawer-num">00</span>
              </Link>
              {navItems.map((item, idx) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`mobile-drawer-link ${isActive(item.path) ? 'active' : ''}`}
                >
                  <span>{item.label}</span>
                  <span className="mobile-drawer-num">0{idx + 1}</span>
                </Link>
              ))}
              <Link to="/open-source" className={`mobile-drawer-link ${location.pathname === '/open-source' ? 'active' : ''}`}>
                <span>Open Source</span>
                <span className="mobile-drawer-num">05</span>
              </Link>
              <Link to="/resume" className={`mobile-drawer-link ${location.pathname === '/resume' ? 'active' : ''}`}>
                <span>Resume</span>
                <span className="mobile-drawer-num">06</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}

export default Navbar
