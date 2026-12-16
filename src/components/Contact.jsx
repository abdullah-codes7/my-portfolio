import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Send, ArrowRight, CheckCircle2, AlertCircle, Calendar, Mail, ArrowUpRight, Clock, ShieldCheck } from 'lucide-react'
import { sendContactMessage } from '../lib/contact'
import { profile } from '../data/profile'
import TechHeading from './TechHeading'
import DoodleArrow from './DoodleArrow'
import './Contact.css'

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const [submitError, setSubmitError] = useState('')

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
          {/* Left: Get in Touch card */}
          <div className="ct-touch-pane">
            <p className="ct-touch-eyebrow">Let&apos;s work together</p>
            <div className="ct-touch-card">
              <h3 className="ct-touch-title">Get in Touch</h3>
              <p className="ct-touch-sub">
                Choose your preferred method to connect and let&apos;s discuss your project.
              </p>
              <div className="ct-touch-rows">
                <Link to="/contact" className="ct-touch-row">
                  <Calendar size={18} aria-hidden="true" />
                  <span className="ct-touch-row-text">
                    <strong>Schedule a Free Call</strong>
                    <small>30-minute strategy session</small>
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
                <a href={profile.socials.email} className="ct-touch-row">
                  <Mail size={18} aria-hidden="true" />
                  <span className="ct-touch-row-text">
                    <strong>{profile.email}</strong>
                    <small>Quick inquiries &amp; questions</small>
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
                <a href={profile.socials.x} target="_blank" rel="noopener noreferrer" className="ct-touch-row">
                  <span className="ct-touch-x" aria-hidden="true">𝕏</span>
                  <span className="ct-touch-row-text">
                    <strong>Connect on X</strong>
                    <small>Follow for updates &amp; insights</small>
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
              <div className="ct-touch-foot">
                <span><Clock size={14} aria-hidden="true" /> Replies within 24 hours</span>
                <span><ShieldCheck size={14} aria-hidden="true" /> Open to remote, freelance &amp; full-time</span>
              </div>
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
            <h3 className="ct-touch-title">Send a Message</h3>
            <p className="ct-touch-sub ct-form-sub">
              Prefer to write? Fill out the form and I&apos;ll get back to you within 24 hours.
            </p>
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
              <label htmlFor="home-name" className="ct-label ct-label-hidden">Name</label>
              <input
                id="home-name"
                name="name"
                type="text"
                className="ct-input"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                autoComplete="name"
              />
              {errors.name && <span className="ct-err">{errors.name}</span>}
            </div>

            <div className="ct-field">
              <label htmlFor="home-email" className="ct-label ct-label-hidden">Email</label>
              <input
                id="home-email"
                name="email"
                type="email"
                className="ct-input"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                autoComplete="email"
              />
              {errors.email && <span className="ct-err">{errors.email}</span>}
            </div>

            <div className="ct-field">
              <label htmlFor="home-message" className="ct-label ct-label-hidden">Message</label>
              <textarea
                id="home-message"
                name="message"
                rows={5}
                className="ct-input ct-textarea"
                placeholder="Your Message"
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
