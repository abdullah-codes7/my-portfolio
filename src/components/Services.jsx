import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Bot,
  Globe,
  LayoutDashboard,
  ShoppingBag,
  Wrench,
  Zap,
} from 'lucide-react'
import TechHeading from './TechHeading'
import './Services.css'

const services = [
  {
    icon: Globe,
    title: 'Business websites',
    text: 'Fast website for your business that turns visitors into calls and messages.',
  },
  {
    icon: LayoutDashboard,
    title: 'Web apps & dashboards',
    text: 'Custom tools to manage your work, customers, and data in one place.',
  },
  {
    icon: Bot,
    title: 'AI chatbots',
    text: 'A chatbot that answers your customers day and night, even when you are offline.',
  },
  {
    icon: Zap,
    title: 'AI tools & automation',
    text: 'Automate repeated work so you save hours every week.',
  },
  {
    icon: ShoppingBag,
    title: 'Online stores',
    text: 'Sell your products online with easy ordering and payment.',
  },
  {
    icon: Wrench,
    title: 'Fix & improve old websites',
    text: 'Slow, broken, or old-looking site? I fix it and make it fast again.',
  },
]

function Services() {
  return (
    <section className="arch-band" id="services">
      <div className="arch-shell">
        <div className="arch-panel svc-panel">
          <div className="arch-head">
            <div className="arch-head-title-group">
              <TechHeading text="What I can build for you" className="arch-h2" />
            </div>
          </div>
          <p className="svc-sub">
            One developer for your website, app, and AI tools. Simple words, clear
            price before we start.
          </p>

          <div className="svc-grid">
            {services.map((service) => (
              <article className="svc-card" key={service.title}>
                <span className="svc-icon" aria-hidden="true">
                  <service.icon size={19} />
                </span>
                <h3 className="svc-title">{service.title}</h3>
                <p className="svc-text">{service.text}</p>
              </article>
            ))}
          </div>

          <Link to="/contact" className="svc-cta">
            <span>Start a project</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default Services
