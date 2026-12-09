import { NavLink } from 'react-router-dom'
import { Home, FolderKanban, BookOpen, UserRound, Mail, Search } from 'lucide-react'
import './BottomNav.css'

const ITEMS = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/projects', label: 'Work', icon: FolderKanban },
  { to: '/blog', label: 'Blog', icon: BookOpen },
  { to: '/about', label: 'About', icon: UserRound },
  { to: '/contact', label: 'Contact', icon: Mail },
]

function BottomNav({ onOpenCommandMenu }) {
  return (
    <nav className="bottom-nav" aria-label="Mobile primary">
      <div className="bottom-nav-pill">
        {ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `bottom-nav-item${isActive ? ' active' : ''}`}
          >
            <Icon size={17} aria-hidden="true" />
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
