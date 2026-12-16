import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import './Services.css'

const services = [
  {
    title: 'Business websites',
    text: 'Fast website that turns visitors into calls and messages.',
  },
  {
    title: 'Web apps & dashboards',
    text: 'Custom tools to manage your work, customers, and data in one place.',
  },
  {
    title: 'AI chatbots',
    text: 'Answers your customers day and night, even when you are offline.',
  },
  {
    title: 'AI tools & automation',
    text: 'Automate repeated work and save hours every week.',
  },
  {
    title: 'Online stores',
    text: 'Sell your products online with easy ordering and payment.',
  },
  {
    title: 'Fix & improve old websites',
    text: 'Slow, broken, or old-looking? I make it fast again.',
  },
]

function Services() {
  return (
    <section className="arch-band" id="services">
      <div className="arch-shell">
        <div className="svc-layout">
          <div className="svc-intro">
            <p className="svc-eyebrow">Services</p>
            <h2 className="svc-heading">
              What I can
              <br />
              build <em>for you</em>
            </h2>
            <p className="svc-sub">
              One developer for your website, app, and AI tools. Simple words,
              clear price before we start.
            </p>
            <Link to="/contact" className="svc-cta">
              Start a project
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="svc-list">
            {services.map((service, i) => (
              <Link to="/contact" className="svc-row" key={service.title}>
                <span className="svc-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="svc-row-main">
                  <span className="svc-title">{service.title}</span>
                  <span className="svc-text">{service.text}</span>
                </span>
                <ArrowUpRight className="svc-arrow" size={18} aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services
