import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { allProjects } from '../data/projects'
import SEO from '../components/SEO'
import TechIcon from '../components/TechIcon'
import './ProjectDetail.css'

function ProjectDetail() {
  const { id } = useParams()
  const project = allProjects.find((p) => p.id === parseInt(id, 10))

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  if (!project) {
    return (
      <section className="arch-band">
        <div className="arch-shell">
          <div className="arch-panel pd-not-found">
            <SEO title="Project Not Found | Abdullah" />
            <h1>Project not found</h1>
            <Link to="/projects" className="arch-btn">
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Back to Projects</span>
            </Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <div className="pd-page">
      <SEO
        title={`${project.title} | Abdullah`}
        description={project.description}
        image={`https://imabdullah.xyz${project.image}`}
        url={`https://imabdullah.xyz/projects/${project.id}`}
        type="article"
      />

      <section className="arch-band">
        <div className="arch-shell">
          <div className="pd-topbar">
            <Link to="/projects" className="arch-head-link">
              <ArrowLeft size={14} aria-hidden="true" />
              <span>All Projects</span>
            </Link>
            <span className="pd-year-tag">{project.year}</span>
          </div>

          <div className="pd-header">
            <div className="pd-meta">
              <span className="arch-tag">{project.category}</span>
              <span className={`pd-status ${project.status === 'Live' ? 'is-live' : ''}`}>
                {project.status}
              </span>
            </div>
            <h1 className="pd-title">{project.title}</h1>
            <p className="pd-role">{project.role}</p>
          </div>

          {project.image && (
            <div className="pd-hero">
              <img
                src={project.image}
                alt={project.title}
                className="pd-hero-img"
                decoding="async"
              />
            </div>
          )}

          <div className="pd-body">
            <div className="pd-section">
              <h2 className="pd-label">Overview</h2>
              <p className="pd-description">{project.longDescription}</p>
            </div>

            <div className="pd-section">
              <h2 className="pd-label">Key Highlights</h2>
              <ul className="pd-features">
                {project.features.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="pd-section">
              <h2 className="pd-label">Tech Stack</h2>
              <div className="pd-tech">
                {project.tech.map((tech) => (
                  <span key={tech} className="arch-tag">
                    <TechIcon name={tech} />
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pd-cta">
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arch-btn arch-btn--primary"
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              )}
              <Link to="/projects" className="arch-btn">
                <span>All Projects</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProjectDetail
