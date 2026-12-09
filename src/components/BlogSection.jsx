import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { allPosts } from '../data/blog'
import BlogCard from './BlogCard'
import TechHeading from './TechHeading'
import './BlogSection.css'

export default function BlogSection() {
  const latestPosts = allPosts.slice(0, 4)

  return (
    <section className="arch-band" id="blog">
      <div className="arch-shell">
        <div className="arch-panel blog-sec-head-wrap">
          <div className="arch-head blog-sec-head">
            <div className="arch-head-title-group">
              <TechHeading text="Writing" className="arch-h2" />
              <span className="arch-count">({allPosts.length})</span>
            </div>
            <Link to="/blog" className="arch-head-link">
              <span>All posts</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>
          <p className="blog-sec-sub">
            Notes and deep-dives on frontend engineering, motion systems, AEO, and shipping full stack software.
          </p>
        </div>

        <div className="blog-grid-2col">
          {latestPosts.map((post) => (
            <div key={post.slug} className="blog-grid-cell">
              <BlogCard post={post} />
            </div>
          ))}
        </div>

        <div className="blog-sec-footer">
          <Link to="/blog" className="arch-btn">
            <span>All posts</span>
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
