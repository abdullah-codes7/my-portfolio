import { useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'
import { allProjects } from '../data/projects'
import './Projects.css'

const SHORT = {
  1: 'Fintech company website',
  3: 'Motion designer portfolio',
  4: 'AI agency website',
}

function FolderSticker() {
  return (
    <svg width="42" height="34" viewBox="0 0 42 34" aria-hidden="true" className="work-folder">
      <rect x="9" y="2" width="20" height="16" rx="2" fill="#fff7e6" stroke="#d9a441" strokeWidth="1.6" transform="rotate(-4 19 10)" />
      <path d="M13 8h11M13 12h8" stroke="#7aa2c9" strokeWidth="1.8" strokeLinecap="round" transform="rotate(-4 19 10)" />
      <path d="M3 11a3 3 0 0 1 3-3h9l3 4h18a3 3 0 0 1 3 3v13a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z" fill="#f6b84b" stroke="#c98a1e" strokeWidth="1.6" />
      <path d="M3 16h36" stroke="#c98a1e" strokeWidth="1.4" />
    </svg>
  )
}

function WorkRow({ project, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <li className={`work-item ${open ? 'is-open' : ''}`}>
      <button
        type="button"
        className="work-row"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        <span className="work-row-name">{project.title}</span>
        <span className="work-row-desc">{SHORT[project.id] || project.description}</span>
        <ChevronDown size={16} className="work-row-chevron" aria-hidden="true" />
      </button>

      {open && (
        <div className="work-detail">
          {project.image && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="work-shot-link">
              <img src={project.image} alt={`${project.title} screenshot`} className="work-shot" loading="lazy" />
            </a>
          )}
          <div className="work-detail-body">
            <p className="work-detail-text">{project.longDescription || project.description}</p>
            {project.features?.length > 0 && (
              <ul className="work-features">
                {project.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            )}
            <div className="work-detail-foot">
              <span className="work-tech">{project.tech?.join(' · ')}</span>
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="work-visit">
                Visit site <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </li>
  )
}

function Projects() {
  return (
    <section className="arch-band" id="projects">
      <div className="arch-shell">
        <div className="work-wrap">
          <h2 className="work-title">Work</h2>
          <div className="work-year">
            <FolderSticker />
            <span className="work-year-badge">2026</span>
          </div>
          <ul className="work-list">
            {allProjects.map((project, index) => (
              <WorkRow key={project.id} project={project} defaultOpen={index === 0} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Projects
