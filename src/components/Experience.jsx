import { useState } from 'react'
import { Briefcase, GraduationCap, ChevronDown } from 'lucide-react'
import { profile } from '../data/profile'
import TechHeading from './TechHeading'
import TechIcon from './TechIcon'
import './Experience.css'

function ExperienceRole({ role }) {
  const [open, setOpen] = useState(Boolean(role.defaultOpen))

  return (
    <div className={`exp-role ${open ? 'is-open' : ''}`}>
      <button
        type="button"
        className="exp-role-trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        <div className="exp-role-main">
          <span className="exp-role-title">{role.title}</span>
          <span className="exp-role-meta">
            {role.type} · <span className="exp-mono">{role.period}</span>
          </span>
        </div>
        <ChevronDown size={15} className="exp-chevron" aria-hidden="true" />
      </button>

      {open && (
        <div className="exp-role-body">
          <ul className="exp-highlights">
            {role.highlights.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
          <div className="exp-skills">
            {role.skills.map((skill) => (
              <span key={skill} className="arch-tag"><TechIcon name={skill} />{skill}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default function Experience() {
  return (
    <section className="arch-band" id="experience">
      <div className="arch-shell">
        <div className="arch-panel">
          <div className="arch-head">
            <div className="arch-head-title-group">
              <TechHeading text="Experience" className="arch-h2" />
            </div>
            <span className="arch-eyebrow">2021 - Present</span>
          </div>

          <div className="exp-groups">
            {profile.experience.map((group) => (
              <div key={group.id} className="exp-org-block">
                <div className="exp-org-header">
                  <span className="exp-org-icon" aria-hidden="true">
                    <Briefcase size={15} />
                  </span>
                  <div className="exp-org-meta">
                    <div className="exp-org-name-row">
                      <h3 className="exp-org-name">{group.org}</h3>
                      {group.active && <span className="exp-active-dot" title="Active" />}
                    </div>
                    <span className="exp-org-loc">{group.location}</span>
                  </div>
                </div>

                <div className="exp-roles-tree">
                  {group.roles.map((role) => (
                    <ExperienceRole key={role.title} role={role} />
                  ))}
                </div>
              </div>
            ))}

            {/* Education Block */}
            <div className="exp-org-block exp-edu-block">
              <div className="exp-org-header">
                <span className="exp-org-icon" aria-hidden="true">
                  <GraduationCap size={15} />
                </span>
                <div className="exp-org-meta">
                  <h3 className="exp-org-name">Education &amp; Self-Study</h3>
                  <span className="exp-org-loc">Computer Science &amp; Systems</span>
                </div>
              </div>

              <div className="exp-roles-tree">
                {profile.education.map((edu) => (
                  <div key={edu.school} className="exp-edu-item">
                    <div className="exp-role-main">
                      <span className="exp-role-title">{edu.school}</span>
                      <span className="exp-role-meta">
                        {edu.degree} · <span className="exp-mono">{edu.period}</span>
                      </span>
                    </div>
                    <div className="exp-skills">
                      {edu.skills.map((s) => (
                        <span key={s} className="arch-tag"><TechIcon name={s} />{s}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
