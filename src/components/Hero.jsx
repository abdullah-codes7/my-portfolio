import { memo, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Code2,
  MapPin,
  Clock,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  BadgeCheck,
} from 'lucide-react'
import { profile } from '../data/profile'
import TechHeading from './TechHeading'
import HeroBlueprint from './HeroBlueprint'
import './Hero.css'

const Hero = memo(function Hero() {
  const [copied, setCopied] = useState(false)
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: profile.timezone,
    })
  }

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section id="hero" className="arch-band">
      <div className="arch-shell">
        <HeroBlueprint />

        {/* Identity Strip */}
        <div className="ah-identity">
          <div className="ah-identity-top">
            <div className="ah-avatar-wrap">
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                className="ah-avatar"
                width="104"
                height="104"
              />
            </div>

            <div className="ah-identity-meta">
              <div className="ah-name-row">
                <TechHeading
                  as="h1"
                  text={profile.name}
                  size={34}
                  weight={700}
                  letterSpacing={-0.03}
                  className="ah-name"
                />
                <BadgeCheck size={20} className="ah-verified" aria-label="Verified" />
              </div>
              <p className="ah-role-line">
                I&apos;m a <span className="ah-role-chip">Full Stack Developer</span> &amp; AI Engineer
              </p>
            </div>
          </div>

          <div className="ah-about">
            <p className="ah-about-label">about me.</p>
            <p className="ah-about-copy">
              Hey! I&apos;m <strong>Abdullah</strong> — a full-stack developer passionate about crafting
              thoughtful <span className="ah-underlined">interfaces</span>, shipping AI tools, and exploring
              emerging tech. I spend most of my time building{' '}
              <span className="ah-underlined">agentic systems</span>, refining motion and performance, and
              turning ideas into production code.
            </p>
            <p className="ah-about-copy">
              When I step away from the editor, you&apos;ll probably find me writing about frontend craft,
              reading about AI, or diving into another{' '}
              <span className="ah-underlined">side project</span>.
            </p>
            <p className="ah-resume-line">
              Get my formal resume{' '}
              <Link to="/resume" className="ah-resume-link">
                here
              </Link>
              .
            </p>
          </div>
        </div>

        {/* 2-Column Metadata Specs */}
        <div className="ah-info-grid">
          <div className="ah-info-col">
            <div className="ah-info-row">
              <span className="ah-info-icon">
                <Code2 size={14} aria-hidden="true" />
              </span>
              <span className="ah-info-text">{profile.title}</span>
            </div>
            <div className="ah-info-row">
              <span className="ah-info-icon">
                <MapPin size={14} aria-hidden="true" />
              </span>
              <span className="ah-info-text">{profile.location} · Remote Worldwide</span>
            </div>
          </div>

          <div className="ah-info-col">
            <div className="ah-info-row">
              <span className="ah-info-icon">
                <Clock size={14} aria-hidden="true" />
              </span>
              <span className="ah-info-text ah-mono">
                {formatTime(time)} <span className="ah-muted">// PKT (UTC+5)</span>
              </span>
            </div>
            <div className="ah-info-row">
              <span className="ah-info-icon">
                <Mail size={14} aria-hidden="true" />
              </span>
              <a href={profile.socials.email} className="ah-info-link">
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="ah-copy-btn"
                aria-label="Copy email address"
                title="Copy email"
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
              </button>
            </div>
          </div>
        </div>

        {/* Social & Quick Channel Tiles */}
        <div className="ah-socials-wrap">
          <p className="ah-follow-note" aria-hidden="true">
            follow me
            <svg viewBox="0 0 64 34" fill="none" aria-hidden="true">
              <path
                d="M5 7c17-5 35 1 48 16"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M46 20l9 4-5 7"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </p>
          <div className="ah-socials-bar">
          <a
            href={profile.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="ah-social-tile"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            <span>GitHub</span>
            <ArrowUpRight size={12} className="ah-tile-arrow" aria-hidden="true" />
          </a>

          <a
            href={profile.socials.x}
            target="_blank"
            rel="noopener noreferrer"
            className="ah-social-tile"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.9 1.15h3.68l-8.04 9.19 9.46 12.51h-7.41l-5.8-7.58-6.63 7.58H.48l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41z" />
            </svg>
            <span>X / Twitter</span>
            <ArrowUpRight size={12} className="ah-tile-arrow" aria-hidden="true" />
          </a>

          <Link to="/open-source" className="ah-social-tile">
            <span>Open Source</span>
            <ArrowUpRight size={12} className="ah-tile-arrow" aria-hidden="true" />
          </Link>

          <Link to="/resume" className="ah-social-tile">
            <span>Resume</span>
            <ArrowUpRight size={12} className="ah-tile-arrow" aria-hidden="true" />
          </Link>
          </div>
        </div>
      </div>
    </section>
  )
})

export default Hero
