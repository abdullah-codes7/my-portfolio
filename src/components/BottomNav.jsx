import { NavLink } from 'react-router-dom'
import { Home, FolderKanban, BookOpen, UserRound, Mail, Search } from 'lucide-react'
import './BottomNav.css'

const ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true, color: '#2563eb', colorDark: '#7cb3ff' },
  { to: '/projects', label: 'Work', icon: FolderKanban, color: '#b45309', colorDark: '#fbbf24' },
  { to: '/blog', label: 'Blog', icon: BookOpen, color: '#db2777', colorDark: '#f9a8d4' },
  { to: '/about', label: 'About', icon: UserRound, color: '#7c3aed', colorDark: '#c4b5fd' },
  { to: '/contact', label: 'Contact', icon: Mail, color: '#0f766e', colorDark: '#5eead4' },
]

function BottomNav({ onOpenCommandMenu }) {
  return (
    <nav className="bottom-nav" aria-label="Mobile primary">
      <div className="bottom-nav-pill">
        {ITEMS.map(({ to, label, icon: Icon, end, color, colorDark }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `bottom-nav-item${isActive ? ' active' : ''}`}
          >
            <span
              className="bottom-nav-glyph"
              style={{ '--nav-color': color, '--nav-color-dark': colorDark }}
            >
              <Icon size={17} aria-hidden="true" />
            </span>
            <span>{label}</span>
          </NavLink>
        ))}
        <button
          type="button"
          className="bottom-nav-item bottom-nav-search"
          onClick={onOpenCommandMenu}
          aria-label="Open command menu"
        >
          <Search size={17} aria-hidden="true" />
          <span>Search</span>
        </button>
      </div>
    </nav>
  )
}

export default BottomNav
