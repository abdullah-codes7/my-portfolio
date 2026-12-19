import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Copy, Share2 } from 'lucide-react'
import { allPosts } from '../data/blog'
import SEO from '../components/SEO'
import './BlogPostPage.css'

function CodeBlock({ language, code }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="art-code-wrap">
      <div className="art-code-bar">
        <span className="art-code-lang">{language || 'text'}</span>
        <button type="button" className="art-code-copy" onClick={handleCopy}>
          {copied ? <Check size={12} /> : <Copy size={12} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="art-code-pre">
        <code>{code}</code>
      </pre>
    </div>
  )
}

export default function BlogPostPage() {
  const { slug } = useParams()
  const [shared, setShared] = useState(false)

  const postIndex = allPosts.findIndex((p) => p.slug === slug)
  const post = postIndex >= 0 ? allPosts[postIndex] : null
  const prevPost = postIndex > 0 ? allPosts[postIndex - 1] : null
  const nextPost = postIndex >= 0 && postIndex < allPosts.length - 1 ? allPosts[postIndex + 1] : null

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  if (!post) {
    return (
      <section className="arch-band">
        <div className="arch-shell">
          <div className="arch-panel art-not-found">
            <SEO title="Article Not Found | Abdullah" />
            <h1>Article not found</h1>
            <p>The post you requested does not exist or may have moved.</p>
            <Link to="/blog" className="arch-btn">
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Back to Blog</span>
            </Link>
          </div>
        </div>
      </section>
    )
  }

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {})
    setShared(true)
    setTimeout(() => setShared(false), 1800)
  }

  return (
    <article className="art-page">
      <SEO
        title={`${post.title} | Abdullah`}
        description={post.excerpt}
        url={`https://www.imabdullah.xyz/blog/${post.slug}`}
        type="article"
        publishedTime={post.date}
        modifiedTime={post.date}
        schema={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BlogPosting',
              headline: post.title,
              description: post.excerpt,
              datePublished: post.date,
              dateModified: post.date,
              author: { '@type': 'Person', name: 'Abdullah', url: 'https://www.imabdullah.xyz' },
              mainEntityOfPage: `https://www.imabdullah.xyz/blog/${post.slug}`,
              image: 'https://www.imabdullah.xyz/og.png',
            },
            ...(post.faqs
              ? [{
                  '@type': 'FAQPage',
                  mainEntity: post.faqs.map((f) => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: { '@type': 'Answer', text: f.a },
                  })),
                }]
              : []),
          ],
        }}
      />

      <section className="arch-band">
        <div className="arch-shell">
          {/* Top Navigation Bar */}
          <div className="art-topbar">
            <Link to="/blog" className="arch-head-link">
              <ArrowLeft size={14} aria-hidden="true" />
              <span>All Posts</span>
            </Link>

            <button type="button" className="art-share-btn" onClick={handleShare}>
              {shared ? <Check size={13} /> : <Share2 size={13} />}
              <span>{shared ? 'Link copied' : 'Share'}</span>
            </button>
          </div>

          {/* Article Header */}
          <header className="art-header">
            <div className="art-meta-row">
              <span className="arch-tag">{post.category}</span>
              <time dateTime={post.date} className="art-date">{post.date}</time>
              <span aria-hidden="true">·</span>
              <span className="art-read">{post.readingTime}</span>
            </div>

            <h1 className="art-title">{post.title}</h1>
            <p className="art-excerpt">{post.excerpt}</p>

            <div className="art-tags">
              {post.tags.map((tag) => (
                <span key={tag} className="arch-tag">{tag}</span>
              ))}
            </div>
          </header>

          {/* Article Body */}
          <div className="art-body">
            {post.sections.map((block, idx) => {
              if (block.type === 'heading') {
                return <h2 key={idx} className="art-h2">{block.text}</h2>
              }
              if (block.type === 'paragraph') {
                return <p key={idx} className="art-p">{block.text}</p>
              }
              if (block.type === 'code') {
                return <CodeBlock key={idx} language={block.language} code={block.code} />
              }
              if (block.type === 'callout') {
                return (
                  <aside key={idx} className="art-callout">
                    <span className="art-callout-title">{block.title}</span>
                    <p>{block.text}</p>
                  </aside>
                )
              }
              if (block.type === 'list') {
                return (
                  <ul key={idx} className="art-list">
                    {block.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                )
              }
              return null
            })}
          </div>

          {post.faqs && (
            <section className="art-faq">
              <h2 className="art-h2">Frequently asked questions</h2>
              {post.faqs.map((f) => (
                <div key={f.q}>
                  <h3 className="art-h2">{f.q}</h3>
                  <p className="art-p">{f.a}</p>
                </div>
              ))}
            </section>
          )}

          {/* Previous / Next Navigation */}
          <nav className="art-pager" aria-label="Article navigation">
            <div className="art-pager-cell">
              {prevPost && (
                <Link to={`/blog/${prevPost.slug}`} className="art-pager-link">
                  <span className="art-pager-dir">
                    <ArrowLeft size={12} aria-hidden="true" /> Previous
                  </span>
                  <span className="art-pager-title">{prevPost.title}</span>
                </Link>
              )}
            </div>
            <div className="art-pager-cell art-pager-cell--right">
              {nextPost && (
                <Link to={`/blog/${nextPost.slug}`} className="art-pager-link">
                  <span className="art-pager-dir">
                    Next <ArrowRight size={12} aria-hidden="true" />
                  </span>
                  <span className="art-pager-title">{nextPost.title}</span>
                </Link>
              )}
            </div>
          </nav>
        </div>
      </section>
    </article>
  )
}
