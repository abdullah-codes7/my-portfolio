import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Send, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react'
import { sendContactMessage } from '../lib/contact'
import { profile } from '../data/profile'
import TechHeading from './TechHeading'
import DoodleArrow from './DoodleArrow'
import './Contact.css'

function Contact() {
  const [time, setTime] = useState(new Date())
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
      timeZone: profile.timezone,
    })
  }

  const validate = () => {
    const next = {}
    if (!formData.name.trim()) next.name = 'Name is required'
    if (!formData.email.trim()) {
      next.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      next.email = 'Enter a valid email address'
    }
    if (!formData.message.trim()) next.message = 'Message is required'
    return next
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
    if (sent) setSent(false)
    if (submitError) setSubmitError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = validate()
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }
    setSubmitting(true)
    setSubmitError('')
    try {
      await sendContactMessage(formData)
      setFormData({ name: '', email: '', message: '' })
      setSent(true)
    } catch (err) {
      setSubmitError(err?.message || 'Failed to send message. Please email directly.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="arch-band" id="contact">
      <div className="arch-shell">
        <div className="arch-panel ct-head-wrap">
          <div className="arch-head ct-head">
            <div className="arch-head-title-group">
              <TechHeading text="Get in Touch" className="arch-h2" />
            </div>
            <Link to="/contact" className="arch-head-link">
              <span>Full contact page</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
          <p className="ct-sub">
            Have a product idea, engineering role, or writing collaboration? Send a message below.
          </p>
        </div>

        <div className="ct-grid">
          {/* Left: Terminal Availability */}
          <div className="ct-terminal-pane">
            <div className="ct-terminal-bar">
              <span className="ct-term-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="ct-term-title">availability.json</span>
              <span className="ct-term-clock">{formatTime(time)} PKT</span>
            </div>
            <pre className="ct-json">{`{
  "status": "available",
  "focus": ["full-stack", "ui-motion", "writing"],
  "response": "< 24 hours",
  "email": "${profile.email}"
}`}</pre>
            <div className="ct-direct-links">
              <a href={profile.socials.email} className="arch-btn">
                Email directly
              </a>
              <a
                href={profile.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                className="arch-btn"
              >
                DM on X
              </a>
            </div>
          </div>

          {/* Right: Quick Dispatch Form */}
          <form className="ct-form-pane" onSubmit={handleSubmit} noValidate>
            <DoodleArrow
              className="doodle-contact"
              variant="hello"
              label="Say hello"
              width="4.5rem"
              delay={250}
            />
            {sent && (
              <div className="ct-alert ct-alert--ok" role="status">
                <CheckCircle2 size={15} aria-hidden="true" />
                <span>Message received. I will reply within 24 hours.</span>
              </div>
            )}

            {submitError && (
              <div className="ct-alert ct-alert--err" role="alert">
                <AlertCircle size={15} aria-hidden="true" />
                <span>{submitError}</span>
              </div>
            )}

            <div className="ct-field">
              <label htmlFor="home-name" className="ct-label">Name</label>
              <input
                id="home-name"
                name="name"
                type="text"
                className="ct-input"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
              />
              {errors.name && <span className="ct-err">{errors.name}</span>}
            </div>

            <div className="ct-field">
              <label htmlFor="home-email" className="ct-label">Email</label>
              <input
                id="home-email"
                name="email"
                type="email"
                className="ct-input"
                placeholder="you@domain.com"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
              />
              {errors.email && <span className="ct-err">{errors.email}</span>}
            </div>

            <div className="ct-field">
              <label htmlFor="home-message" className="ct-label">Message</label>
              <textarea
                id="home-message"
                name="message"
                rows={3}
                className="ct-input ct-textarea"
                placeholder="Project scope, timeline, or collaboration details..."
                value={formData.message}
                onChange={handleChange}
              />
              {errors.message && <span className="ct-err">{errors.message}</span>}
            </div>

            <button
              type="submit"
              className="arch-btn arch-btn--primary ct-submit"
              disabled={submitting}
            >
              <Send size={13} aria-hidden="true" />
              <span>{submitting ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
