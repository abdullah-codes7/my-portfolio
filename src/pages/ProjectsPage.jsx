import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import SEO from '../components/SEO'
import TechHeading from '../components/TechHeading'
import TechIcon from '../components/TechIcon'
import { allProjects, projectFilters } from '../data/projects'
import './ProjectsPage.css'

function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('All')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const filteredProjects =
    activeFilter === 'All'
      ? allProjects
      : allProjects.filter(
          (p) =>
            p.category === activeFilter ||
            (Array.isArray(p.categories) && p.categories.includes(activeFilter))
        )

  return (
    <div className="projects-page">
      <SEO
        title="Projects | Abdullah"
        description="Explore Abdullah's portfolio of web applications, UI motion systems, and AI platforms."
        url="https://imabdullah.xyz/projects"
      />

      <section className="arch-band">
        <div className="arch-shell">
          <div className="page-head-panel">
            <span className="arch-eyebrow">
              <span className="arch-eyebrow-dot" aria-hidden="true" />
              Selected Builds
            </span>
            <TechHeading as="h1" text="Projects" size={50} weight={700} letterSpacing={-0.03} className="page-head-title" />
            <p className="page-head-sub">
              Production websites, motion-driven portfolios, and AI-focused web platforms built end-to-end.
            </p>
          </div>
        </div>
      </section>

      <div className="arch-divider" aria-hidden="true">
        <div className="arch-divider-inner" />
      </div>

      <section className="arch-band">
        <div className="arch-shell">
          <div className="pp-controls">
            <div className="pp-filters" role="tablist" aria-label="Project categories">
              {projectFilters.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter}
                  className={`pp-filter-btn ${activeFilter === filter ? 'active' : ''}`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
            <span className="pp-count">{filteredProjects.length} shown</span>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="pp-grid">
              {filteredProjects.map((project) => (
                <article key={project.id} className="pp-card">
                  <Link to={`/projects/${project.id}`} className="pp-card-link">
                    {project.image && (
                      <div className="pp-img-wrap">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="pp-img"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    )}

                    <div className="pp-card-body">
                      <div className="pp-meta">
                        <span className="arch-tag">{project.category}</span>
                        <span className={`pp-status ${project.status === 'Live' ? 'is-live' : ''}`}>
                          {project.status}
                        </span>
                        <span className="pp-year">{project.year}</span>
                      </div>

                      <h2 className="pp-title">
                        <span>{project.title}</span>
                        <ArrowUpRight size={15} className="pp-arrow" aria-hidden="true" />
                      </h2>

                      <p className="pp-desc">{project.description}</p>

                      <div className="pp-tech">
                        {project.tech.map((t) => (
                          <span key={t} className="arch-tag">
                            <TechIcon name={t} />
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <div className="pp-empty">
              <p>No projects found in &ldquo;{activeFilter}&rdquo;.</p>
              <button
                type="button"
                className="arch-btn"
                onClick={() => setActiveFilter('All')}
              >
                Show all projects
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}

export default ProjectsPage
