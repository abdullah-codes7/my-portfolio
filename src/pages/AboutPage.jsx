import { useEffect } from 'react'
import { GitHubCalendar } from 'react-github-calendar'
import { Code2, Shield, Zap, Heart } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { profile } from '../data/profile'
import SEO from '../components/SEO'
import TechHeading from '../components/TechHeading'
import DoodleArrow from '../components/DoodleArrow'
import Bookshelf from '../components/Bookshelf'
import './AboutPage.css'

const values = [
  {
    title: 'Clean Code',
    description: "Readable, maintainable, and straightforward. If another engineer can't follow it quickly, it isn't finished.",
    icon: Code2,
  },
  {
    title: 'Security First',
    description: 'Every input and contract boundary matters. Security is designed in from the start, not bolted on later.',
    icon: Shield,
  },
  {
    title: 'Performance',
    description: 'Smooth 60fps interactions, lean bundles, and zero layout thrash across desktop and mobile devices.',
    icon: Zap,
  },
  {
    title: 'Clarity & Writing',
    description: 'Documenting what I build sharpens engineering decisions and helps others solve real problems faster.',
    icon: Heart,
  },
]

function AboutPage() {
  const { theme } = useTheme()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="about-page">
      <SEO
        title="About | Abdullah"
        description="Learn more about Abdullah, a Full Stack Developer and technical writer building scalable web applications, AI tools, and decentralized protocols."
        url="https://imabdullah.xyz/about"
      />

      <section className="arch-band">
        <div className="arch-shell">
          <div className="page-head-panel">
            <span className="arch-eyebrow">
              <span className="arch-eyebrow-dot" aria-hidden="true" />
              Profile &amp; Story
            </span>
            <TechHeading as="h1" text="About Abdullah" size={50} weight={700} letterSpacing={-0.03} className="page-head-title" />
            <p className="page-head-sub">
              Full stack developer and technical writer building clean interfaces, AI-powered tools, and modern web systems.
            </p>
          </div>
        </div>
      </section>

      <div className="arch-divider" aria-hidden="true">
        <div className="arch-divider-inner" />
      </div>

      {/* Bio + Media */}
      <section className="arch-band">
        <div className="arch-shell">
          <div className="ap-bio-grid">
            <div className="ap-bio-copy">
              <ul className="ap-bio-list">
                {profile.aboutPoints.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
            <div className="ap-bio-media">
              <video
                src="https://ihjnlxtcammfqazs.public.blob.vercel-storage.com/ascii-art-21st.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="ap-video"
              />
              <DoodleArrow
                className="doodle-about"
                variant="watch"
                label="Watch this"
                width="4.75rem"
                delay={250}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="arch-divider" aria-hidden="true">
        <div className="arch-divider-inner" />
      </div>

      {/* Journey Timeline */}
      <section className="arch-band">
        <div className="arch-shell">
          <div className="arch-panel">
            <div className="arch-head">
              <TechHeading text="Journey" className="arch-h2" />
              <span className="arch-eyebrow">2021 - 2026</span>
            </div>

            <div className="ap-timeline">
              {profile.timeline.map((item) => (
                <div key={item.year} className="ap-tl-item">
                  <span className="ap-tl-year">{item.year}</span>
                  <div className="ap-tl-content">
                    <h3 className="ap-tl-title">{item.title}</h3>
                    <p className="ap-tl-desc">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="arch-divider" aria-hidden="true">
        <div className="arch-divider-inner" />
      </div>

      {/* Bookshelf */}
      <section className="arch-band">
        <div className="arch-shell">
          <Bookshelf />
        </div>
      </section>

      <div className="arch-divider" aria-hidden="true">
        <div className="arch-divider-inner" />
      </div>

      {/* GitHub Contributions */}
      <section className="arch-band">
        <div className="arch-shell">
          <div className="arch-panel">
            <div className="arch-head">
              <TechHeading text="Open Source Activity" className="arch-h2" />
              <span className="arch-eyebrow">@{profile.githubUsername}</span>
            </div>
            <div className="ap-github-scroll">
              <GitHubCalendar
                username={profile.githubUsername}
                colorScheme={theme === 'light' ? 'light' : 'dark'}
                blockSize={11}
                blockMargin={4}
                fontSize={12}
                theme={{
                  light: ['#ebedf0', '#d4d4d8', '#a1a1aa', '#52525b', '#27272a'],
                  dark: ['#151518', '#2a2a30', '#45454d', '#71717a', '#d4d4d8'],
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="arch-divider" aria-hidden="true">
        <div className="arch-divider-inner" />
      </div>

      {/* Principles */}
      <section className="arch-band">
        <div className="arch-shell">
          <div className="arch-panel ap-val-head">
            <TechHeading text="Engineering Principles" className="arch-h2" />
          </div>
          <div className="ap-values-grid">
            {values.map((val) => {
              const Icon = val.icon
              return (
                <div key={val.title} className="ap-value-cell">
                  <span className="ap-value-icon" aria-hidden="true">
                    <Icon size={16} />
                  </span>
                  <h3 className="ap-value-title">{val.title}</h3>
                  <p className="ap-value-desc">{val.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
