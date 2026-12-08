import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import './BlogCard.css'

export default function BlogCard({ post }) {
  return (
    <Link to={`/blog/${post.slug}`} className="blog-card">
      <div className="blog-card-body">
        <div className="blog-card-top">
          <span className="blog-card-cat">{post.category}</span>
          {post.featured && <span className="blog-card-featured">Featured</span>}
        </div>

        <div className="blog-card-meta">
          <time dateTime={post.date}>{post.date}</time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime}</span>
        </div>

        <h3 className="blog-card-title">
          <span>{post.title}</span>
          <ArrowUpRight size={15} className="blog-card-arrow" aria-hidden="true" />
        </h3>

        <p className="blog-card-excerpt">{post.excerpt}</p>
      </div>
    </Link>
  )
}
