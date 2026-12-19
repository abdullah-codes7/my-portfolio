import { useEffect, useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { allPosts, blogCategories } from '../data/blog'
import BlogCard from '../components/BlogCard'
import TechHeading from '../components/TechHeading'
import SEO from '../components/SEO'
import './BlogPage.css'

export default function BlogPage() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return allPosts.filter((post) => {
      const matchesCat = category === 'All' || post.category === category
      if (!matchesCat) return false
      if (!q) return true
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [category, query])

  return (
    <div className="blog-page">
      <SEO
        title="Blog — Websites, AI Chatbots & Automation | Abdullah"
        description="Simple, practical guides for small businesses: website cost, AI chatbots, automation, and getting more customers from your website."
        url="https://www.imabdullah.xyz/blog"
      />

      <section className="arch-band">
        <div className="arch-shell">
          <div className="page-head-panel">
            <span className="arch-eyebrow">
              <span className="arch-eyebrow-dot" aria-hidden="true" />
              Writing &amp; Notes
            </span>
            <TechHeading as="h1" text="Blog" size={50} weight={700} letterSpacing={-0.03} className="page-head-title" />
            <p className="page-head-sub">
              Simple guides for business owners: websites, AI chatbots, automation, and getting more customers online.
            </p>
          </div>
        </div>
      </section>

      <div className="arch-divider" aria-hidden="true">
        <div className="arch-divider-inner" />
      </div>

      <section className="arch-band">
        <div className="arch-shell">
          {/* Controls Bar */}
          <div className="bp-controls">
            <div className="bp-filters" role="tablist" aria-label="Blog topics">
              {blogCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  className={`bp-filter-btn ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="bp-search-wrap">
              <Search size={14} className="bp-search-icon" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="bp-search-input"
                aria-label="Search blog posts"
              />
            </div>
          </div>

          {/* Posts Grid */}
          {filtered.length > 0 ? (
            <div className="bp-grid">
              {filtered.map((post) => (
                <div key={post.slug} className="bp-cell">
                  <BlogCard post={post} />
                </div>
              ))}
            </div>
          ) : (
            <div className="bp-empty">
              <p>No articles match your current filter.</p>
              <button
                type="button"
                className="arch-btn"
                onClick={() => {
                  setCategory('All')
                  setQuery('')
                }}
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
