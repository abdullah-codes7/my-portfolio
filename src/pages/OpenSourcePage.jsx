import { useEffect } from 'react'
import { ArrowUpRight } from 'lucide-react'
import SEO from '../components/SEO'
import TechHeading from '../components/TechHeading'
import TechIcon from '../components/TechIcon'
import './OpenSourcePage.css'

const openSourceProjects = [
  {
    id: 1,
    title: 'AEO FLOW',
    description:
      'A structured toolkit for autonomous coding agents, Artificial Engine Optimization (AEO), and Generative Engine Optimization (GEO) workflows across modern codebases.',
    tech: ['AI Agents', 'AEO', 'GEO'],
    status: 'In Progress',
    github: 'https://github.com/abdullah-codes7',
  },
]

function OpenSourcePage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="os-page">
      <SEO
        title="Open Source | Abdullah"
        description="Explore open source tools, libraries, and frameworks built by Abdullah for the developer community."
        url="https://imabdullah.xyz/open-source"
      />

      <section className="arch-band">
        <div className="arch-shell">
          <div className="page-head-panel">
            <span className="arch-eyebrow">
              <span className="arch-eyebrow-dot" aria-hidden="true" />
              Free &amp; Open
            </span>
            <TechHeading as="h1" text="Open Source" size={50} weight={700} letterSpacing={-0.03} className="page-head-title" />
            <p className="page-head-sub">
              Tools, libraries, and agentic utilities shared openly with the developer community.
            </p>
          </div>
        </div>
      </section>

      <div className="arch-divider" aria-hidden="true">
        <div className="arch-divider-inner" />
      </div>

      <section className="arch-band">
        <div className="arch-shell">
          <div className="os-list">
            {openSourceProjects.map((project) => (
              <div key={project.id} className="os-row">
                <div className="os-row-info">
                  <div className="os-row-head">
                    <h2 className="os-row-title">{project.title}</h2>
                    <span className="arch-tag">{project.status}</span>
                  </div>
                  <p className="os-row-desc">{project.description}</p>
                  <div className="os-row-tags">
                    {project.tech.map((t) => (
                      <span key={t} className="arch-tag">
                        <TechIcon name={t} />
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="os-row-action">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arch-btn"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default OpenSourcePage
