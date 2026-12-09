import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { profile } from '../data/profile'
import TechHeading from './TechHeading'
import './About.css'

function About() {
  return (
    <section className="arch-band" id="about">
      <div className="arch-shell">
        <div className="arch-panel">
          <div className="arch-head">
            <div className="arch-head-title-group">
              <TechHeading text="About" className="arch-h2" />
            </div>
            <Link to="/about" className="arch-head-link">
              <span>Full profile</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <ul className="ab-bullets">
            {profile.aboutPoints.map((point, idx) => (
              <li key={idx} className="ab-bullet-item">
                <span className="ab-bullet-marker" aria-hidden="true">→</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          {/* Dotted-leader architectural stats */}
          <div className="ab-stats-list">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="ab-stat-row">
                <span className="ab-stat-label">{stat.label}</span>
                <span className="ab-stat-dots" aria-hidden="true" />
                <span className="ab-stat-val">{stat.value}</span>
              </div>
            ))}
          </div>

          <blockquote className="ab-quote">
            &ldquo;{profile.quote}&rdquo;
          </blockquote>
        </div>
      </div>
    </section>
  )
}

export default About
