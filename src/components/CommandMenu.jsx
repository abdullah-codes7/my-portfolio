import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Search,
  Home,
  FileText,
  FolderGit2,
  User,
  Mail,
  Code2,
  Link2,
  Sun,
  Moon,
  Sparkles,
  Copy,
  Check,
  ArrowUpRight,
  CornerDownLeft,
} from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { allPosts } from '../data/blog'
import { allProjects } from '../data/projects'
import { profile } from '../data/profile'
import './CommandMenu.css'

export default function CommandMenu({ isOpen, onClose, onOpen, onOpenChat }) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()

  // Global Cmd+K / Ctrl+K listener
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (isOpen) onClose()
        else onOpen()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onOpen, onClose])

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setActiveIndex(0)
      const t = setTimeout(() => inputRef.current?.focus(), 20)
      return () => clearTimeout(t)
    }
  }, [isOpen])

  const allItems = useMemo(() => {
    const pages = [
      { id: 'page-home', group: 'Pages', label: 'Home', hint: 'G H', icon: Home, action: () => navigate('/') },
      { id: 'page-blog', group: 'Pages', label: 'Blog & Articles', hint: 'G B', icon: FileText, action: () => navigate('/blog') },
      { id: 'page-projects', group: 'Pages', label: 'Projects', hint: 'G P', icon: FolderGit2, action: () => navigate('/projects') },
      { id: 'page-about', group: 'Pages', label: 'About', hint: 'G A', icon: User, action: () => navigate('/about') },
      { id: 'page-os', group: 'Pages', label: 'Open Source', hint: 'G O', icon: Code2, action: () => navigate('/open-source') },
      { id: 'page-resume', group: 'Pages', label: 'Resume', hint: 'G R', icon: FileText, action: () => navigate('/resume') },
      { id: 'page-contact', group: 'Pages', label: 'Contact', hint: 'G C', icon: Mail, action: () => navigate('/contact') },
      { id: 'page-links', group: 'Pages', label: 'Links', hint: 'G L', icon: Link2, action: () => navigate('/links') },
    ]

    const posts = allPosts.map((post) => ({
      id: `post-${post.slug}`,
      group: 'Writing',
      label: post.title,
      sublabel: `${post.category} · ${post.readingTime}`,
      icon: FileText,
      action: () => navigate(`/blog/${post.slug}`),
    }))

    const projects = allProjects.map((project) => ({
      id: `project-${project.id}`,
      group: 'Projects',
      label: project.title,
      sublabel: `${project.category} · ${project.year}`,
      icon: FolderGit2,
      action: () => navigate(`/projects/${project.id}`),
    }))

    const actions = [
      {
        id: 'act-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        hint: 'D',
        icon: theme === 'dark' ? Sun : Moon,
        action: () => toggleTheme(),
      },
      {
        id: 'act-ai',
        group: 'Actions',
        label: 'Ask Portfolio AI Assistant',
        icon: Sparkles,
        action: () => onOpenChat(),
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: copiedEmail ? 'Copied contact@imabdullah.xyz' : 'Copy Email Address',
        sublabel: profile.email,
        icon: copiedEmail ? Check : Copy,
        keepOpen: true,
        action: () => {
          navigator.clipboard?.writeText(profile.email).catch(() => {})
          setCopiedEmail(true)
          setTimeout(() => setCopiedEmail(false), 1800)
        },
      },
      {
        id: 'act-github',
        group: 'Links',
        label: 'GitHub (@abdullah-codes7)',
        icon: ArrowUpRight,
        action: () => window.open(profile.socials.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-x',
        group: 'Links',
        label: 'X / Twitter (@abdullah_codes7)',
        icon: ArrowUpRight,
        action: () => window.open(profile.socials.x, '_blank', 'noopener,noreferrer'),
      },
    ]

    return [...pages, ...posts, ...projects, ...actions]
  }, [navigate, theme, toggleTheme, onOpenChat, copiedEmail])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return allItems
    return allItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.sublabel && item.sublabel.toLowerCase().includes(q))
    )
  }, [allItems, query])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  // Keyboard navigation inside modal
  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0))
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault()
        const selected = filtered[activeIndex]
        selected.action()
        if (!selected.keepOpen) onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, filtered, activeIndex, onClose])

  if (!isOpen) return null

  const grouped = filtered.reduce((acc, item, idx) => {
    if (!acc[item.group]) acc[item.group] = []
    acc[item.group].push({ ...item, flatIndex: idx })
    return acc
  }, {})

  return (
    <div className="cmd-backdrop" role="presentation" onClick={onClose}>
      <div
        className="cmd-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Command Menu"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cmd-input-row">
          <Search size={16} className="cmd-search-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Type a command, article, project, or page..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search commands"
          />
          <kbd className="cmd-esc">ESC</kbd>
        </div>

        <div className="cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <div className="cmd-empty">No matching results for &ldquo;{query}&rdquo;</div>
          ) : (
            Object.entries(grouped).map(([groupName, items]) => (
              <div key={groupName} className="cmd-group">
                <div className="cmd-group-label">{groupName}</div>
                {items.map((item) => {
                  const Icon = item.icon
                  const isActive = item.flatIndex === activeIndex
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      className={`cmd-item ${isActive ? 'active' : ''}`}
                      onMouseEnter={() => setActiveIndex(item.flatIndex)}
                      onClick={() => {
                        item.action()
                        if (!item.keepOpen) onClose()
                      }}
                    >
                      <span className="cmd-item-left">
                        <Icon size={15} className="cmd-item-icon" aria-hidden="true" />
                        <span className="cmd-item-text">
                          <span className="cmd-item-label">{item.label}</span>
                          {item.sublabel && <span className="cmd-item-sub">{item.sublabel}</span>}
                        </span>
                      </span>
                      {item.hint && <kbd className="cmd-item-hint">{item.hint}</kbd>}
                    </button>
                  )
                })}
              </div>
            ))
          )}
        </div>

        <div className="cmd-footer">
          <span className="cmd-footer-brand">ABDULLAH // NAV</span>
          <span className="cmd-footer-hints">
            <span>Navigate ↑↓</span>
            <span className="cmd-footer-sep">·</span>
            <span className="cmd-footer-enter">
              Open <CornerDownLeft size={12} aria-hidden="true" />
            </span>
          </span>
        </div>
      </div>
    </div>
  )
}
