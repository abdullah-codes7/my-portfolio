import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import SEO from '../components/SEO'
import './NotFound.css'

function NotFound() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <section className="arch-band">
      <SEO title="404 | Abdullah" />
      <div className="arch-shell">
        <div className="nf-wrap">
          <div className="nf-code">404</div>
          <h1 className="nf-title">Page Not Found</h1>
          <p className="nf-desc">
            The route you requested does not exist or has moved.
          </p>
          <Link to="/" className="arch-btn arch-btn--primary">
            <ArrowLeft size={14} aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  )
}

export default NotFound
