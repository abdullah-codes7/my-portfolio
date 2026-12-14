import { useEffect } from 'react'
import { Printer, ExternalLink, Mail, MapPin } from 'lucide-react'
import { profile } from '../data/profile'
import SEO from '../components/SEO'
import TechIcon from '../components/TechIcon'
import './ResumePage.css'

function ResumePage() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="resume-page">
      <SEO
        title="Resume | Abdullah"
        description="Full Stack Developer resume and curriculum vitae."
        url="https://imabdullah.xyz/resume"
      />

      <section className="arch-band">
        <div className="arch-shell">
          <div className="res-topbar">
            <span className="arch-eyebrow">
              <span className="arch-eyebrow-dot" aria-hidden="true" />
              Curriculum Vitae
            </span>

            <div className="res-top-actions">
              <a href="/resume.html" target="_blank" rel="noopener noreferrer" className="arch-btn">
                <span>HTML Version</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => window.print()}
                className="arch-btn arch-btn--primary"
              >
                <Printer size={13} aria-hidden="true" />
                <span>Print / Save PDF</span>
              </button>
            </div>
          </div>

          <div className="res-hero">
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              className="res-avatar"
              width="76"
              height="76"
            />
            <div className="res-hero-info">
              <h1 className="res-name">{profile.name}</h1>
              <p className="res-role">{profile.title}</p>
              <div className="res-meta">
                <span><MapPin size={13} aria-hidden="true" /> {profile.location}</span>
                <a href={profile.socials.email}><Mail size={13} aria-hidden="true" /> {profile.email}</a>
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="res-block">
            <h2 className="res-label">Summary</h2>
            <p className="res-summary">
              Self-taught Full Stack Developer and technical writer with 4+ years of hands-on experience shipping high-performance web applications, custom scroll motion systems, and decentralized protocols.
            </p>
          </div>

          {/* Experience */}
          <div className="res-block">
            <h2 className="res-label">Experience</h2>
            <div className="res-list">
              {profile.experience.map((group) =>
                group.roles.map((role) => (
                  <div key={role.title} className="res-item">
                    <div className="res-item-head">
                      <div>
                        <h3 className="res-item-title">{role.title}</h3>
                        <span className="res-item-sub">{group.org} · {role.type}</span>
                      </div>
                      <span className="res-period">{role.period}</span>
                    </div>
                    <ul className="res-bullets">
                      {role.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Education */}
          <div className="res-block">
            <h2 className="res-label">Education</h2>
            <div className="res-list">
              {profile.education.map((edu) => (
                <div key={edu.school} className="res-item">
                  <div className="res-item-head">
                    <div>
                      <h3 className="res-item-title">{edu.school}</h3>
                      <span className="res-item-sub">{edu.degree}</span>
                    </div>
                    <span className="res-period">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Skills */}
          <div className="res-block res-block--last">
            <h2 className="res-label">Technical Stack</h2>
            <div className="res-skills-grid">
              {profile.stackGroups.map((grp) => (
                <div key={grp.index} className="res-skill-col">
                  <span className="res-skill-cat">{grp.title}</span>
                  <div className="res-skill-tags">
                    {grp.items.map((item) => (
                      <span key={item} className="arch-tag">
                        <TechIcon name={item} />
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ResumePage
