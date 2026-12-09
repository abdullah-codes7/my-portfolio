import { useEffect, useState } from 'react'
import { Mail, ArrowUpRight, Send, CheckCircle2, AlertCircle } from 'lucide-react'
import { sendContactMessage } from '../lib/contact'
import { profile } from '../data/profile'
import SEO from '../components/SEO'
import TechHeading from '../components/TechHeading'
import './ContactPage.css'

const contactMethods = [
  {
    title: 'Email',
    value: profile.email,
    href: profile.socials.email,
  },
  {
    title: 'GitHub',
    value: `@${profile.githubUsername}`,
    href: profile.socials.github,
  },
  {
    title: 'X (Twitter)',
    value: `@${profile.handle}`,
    href: profile.socials.x,
  },
]

function ContactPage() {
  const [time, setTime] = useState(new Date())
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSent, setIsSent] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    window.scrollTo(0, 0)
    const timer = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])

  const validate = () => {
    const newErrors = {}
    if (!formData.name.trim()) newErrors.name = 'Name is required'
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address'
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required'
    if (!formData.message.trim()) newErrors.message = 'Message is required'
    return newErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
    if (isSent) setIsSent(false)
    if (submitError) setSubmitError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validate()
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }
    setIsSubmitting(true)
    setSubmitError('')
    try {
      await sendContactMessage({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: `[${formData.subject}] ${formData.message}`,
      })
      setFormData({ name: '', email: '', subject: '', message: '' })
      setErrors({})
      setIsSent(true)
    } catch (err) {
      setSubmitError(err?.message || 'Failed to send message. Please email directly.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
      timeZone: profile.timezone,
    })
  }

  return (
    <div className="contact-page">
      <SEO
        title="Contact | Abdullah"
        description="Get in touch with Abdullah. Available for freelance builds, writing collaborations, and full-time engineering roles."
        url="https://imabdullah.xyz/contact"
      />

      <section className="arch-band">
        <div className="arch-shell">
          <div className="page-head-panel">
            <span className="arch-eyebrow">
              <span className="arch-eyebrow-dot" aria-hidden="true" />
              Direct Dispatch
            </span>
            <TechHeading as="h1" text="Get in Touch" size={50} weight={700} letterSpacing={-0.03} className="page-head-title" />
            <p className="page-head-sub">
              Open to freelance engineering, full-time opportunities, and technical writing collaborations.
            </p>
          </div>
        </div>
      </section>

      <div className="arch-divider" aria-hidden="true">
        <div className="arch-divider-inner" />
      </div>

      <section className="arch-band">
        <div className="arch-shell">
          <div className="cp-arch-grid">
            {/* Form Column */}
            <form className="cp-form-col" onSubmit={handleSubmit} noValidate>
              {isSent && (
                <div className="cp-alert cp-alert--ok" role="status" aria-live="polite">
                  <CheckCircle2 size={15} aria-hidden="true" />
                  <span>Message received. Thanks for reaching out — I&apos;ll reply within 24 hours.</span>
                </div>
              )}

              {submitError && (
                <div className="cp-alert cp-alert--err" role="alert">
                  <AlertCircle size={15} aria-hidden="true" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="cp-field">
                <label htmlFor="cp-name" className="cp-label">01 / Name</label>
                <input
                  id="cp-name"
                  name="name"
                  type="text"
                  className="cp-input"
                  placeholder="Your full name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                />
                {errors.name && <span className="cp-err">{errors.name}</span>}
              </div>

              <div className="cp-field">
                <label htmlFor="cp-email" className="cp-label">02 / Email</label>
                <input
                  id="cp-email"
                  name="email"
                  type="email"
                  className="cp-input"
                  placeholder="you@domain.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
                {errors.email && <span className="cp-err">{errors.email}</span>}
              </div>

              <div className="cp-field">
                <label htmlFor="cp-subject" className="cp-label">03 / Subject</label>
                <input
                  id="cp-subject"
                  name="subject"
                  type="text"
                  className="cp-input"
                  placeholder="Project inquiry, collaboration, writing..."
                  value={formData.subject}
                  onChange={handleChange}
                />
                {errors.subject && <span className="cp-err">{errors.subject}</span>}
              </div>

              <div className="cp-field">
                <label htmlFor="cp-message" className="cp-label">04 / Message</label>
                <textarea
                  id="cp-message"
                  name="message"
                  rows={5}
                  className="cp-input cp-textarea"
                  placeholder="Tell me about your project, timeline, and goals..."
                  value={formData.message}
                  onChange={handleChange}
                />
                {errors.message && <span className="cp-err">{errors.message}</span>}
              </div>

              <button type="submit" className="arch-btn arch-btn--primary" disabled={isSubmitting}>
                <Send size={13} aria-hidden="true" />
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>

            {/* Sidebar Column */}
            <aside className="cp-side-col">
              <div className="cp-side-block">
                <span className="cp-side-label">Availability</span>
                <div className="cp-avail-row">
                  <span className="cp-avail-dot" aria-hidden="true" />
                  <span>{profile.availability}</span>
                </div>
                <div className="cp-clock-row">
                  <span>Local Time:</span>
                  <strong>{formatTime(time)} PKT</strong>
                </div>
              </div>

              <div className="cp-methods-list">
                {contactMethods.map((m) => (
                  <a
                    key={m.title}
                    href={m.href}
                    target={m.href.startsWith('http') ? '_blank' : undefined}
                    rel={m.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="cp-method-row"
                  >
                    <div className="cp-method-left">
                      <Mail size={14} className="cp-method-icon" aria-hidden="true" />
                      <div>
                        <div className="cp-method-title">{m.title}</div>
                        <div className="cp-method-val">{m.value}</div>
                      </div>
                    </div>
                    <ArrowUpRight size={14} className="cp-method-arrow" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ContactPage
