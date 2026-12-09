import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, ChevronDown, FolderGit2 } from 'lucide-react'
import { allProjects } from '../data/projects'
import TechHeading from './TechHeading'
import './Projects.css'

function ProjectRow({ project, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen)

  return (
    <div className={`proj-row ${open ? 'is-open' : ''}`}>
      <div className="proj-row-head">
        <button
          type="button"
          className="proj-row-trigger"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
        >
          <span className="proj-row-icon" aria-hidden="true">
            <FolderGit2 size={15} />
          </span>

          <span className="proj-row-meta">
            <span className="proj-row-title">{project.title}</span>
            <span className="proj-row-sub">
              {project.category} · {project.year}
            </span>
          </span>

          <span className={`proj-status ${project.status === 'Live' ? 'is-live' : ''}`}>
            {project.status}
          </span>

          <ChevronDown size={15} className="proj-chevron" aria-hidden="true" />
        </button>

        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="proj-ext-btn"
            aria-label={`Visit ${project.title}`}
            title={`Visit ${project.title}`}
          >
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        )}
      </div>

      {open && (
        <div className="proj-row-body">
          <div className="proj-row-content">
            {project.image && (
              <Link to={`/projects/${project.id}`} className="proj-thumb-link">
                <img
                  src={project.image}
                  alt={project.title}
                  className="proj-thumb"
                  loading="lazy"
                  decoding="async"
                />
              </Link>
            )}
            <div className="proj-details">
              <p className="proj-desc">{project.longDescription}</p>
              <ul className="proj-features">
                {project.features.map((feat, idx) => (
                  <li key={idx}>{feat}</li>
                ))}
              </ul>
              <div className="proj-tags">
                {project.tech.map((t) => (
                  <span key={t} className="arch-tag">{t}</span>
                ))}
              </div>
              <div className="proj-detail-links">
                <Link to={`/projects/${project.id}`} className="arch-btn">
                  <span>Case Study</span>
                  <ArrowRight size={13} aria-hidden="true" />
                </Link>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arch-btn"
                  >
                    <span>Live Site</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Projects() {
  return (
    <section className="arch-band" id="projects">
      <div className="arch-shell">
        <div className="arch-panel proj-head-wrap">
          <div className="arch-head proj-head">
            <div className="arch-head-title-group">
              <TechHeading text="Projects" className="arch-h2" />
              <span className="arch-count">({allProjects.length})</span>
            </div>
            <Link to="/projects" className="arch-head-link">
              <span>All projects</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
          <p className="proj-sub">
            Selected client and product builds. Click any row to expand specifications and screenshots.
          </p>
        </div>

        <div className="proj-list">
          {allProjects.map((project, index) => (
            <ProjectRow key={project.id} project={project} defaultOpen={index === 0} />
          ))}
        </div>

        <div className="proj-footer">
          <Link to="/projects" className="arch-btn">
            <span>All projects</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Projects
