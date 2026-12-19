import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { allPosts } from '../src/data/blog.js'

const BASE = 'https://www.imabdullah.xyz'
const template = readFileSync('dist/index.html', 'utf8')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function page({ path, title, description, body, schema }) {
  let html = template
    .replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(description)}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${BASE}${path}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(description)}">`)
    .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${esc(title)}">`)
    .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${esc(description)}">`)
  html = html.replace('</head>', `    <link rel="canonical" href="${BASE}${path}">\n${schema ? `    <script type="application/ld+json">${JSON.stringify(schema)}</script>\n` : ''}  </head>`)
  html = html.replace('<div id="root"></div>', `<div id="root"><main>${body}</main></div>`)
  const dir = path === '/' ? 'dist' : `dist${path}`
  mkdirSync(dir, { recursive: true })
  writeFileSync(`${dir}/index.html`, html)
}

const person = { '@type': 'Person', '@id': `${BASE}/#person`, name: 'Abdullah', url: BASE, email: 'contact@imabdullah.xyz', jobTitle: 'Web Developer & AI Tools Builder', sameAs: ['https://github.com/abdullah-codes7', 'https://twitter.com/abdullah_codes7'] }

page({ path: '/blog', title: 'Blog — Websites, AI Chatbots & Automation | Abdullah', description: 'Simple, practical guides for small businesses: website cost, AI chatbots, automation, and getting more customers from your website.',
  body: `<h1>Blog</h1><p>Practical guides for small businesses.</p><ul>${allPosts.map(p => `<li><a href="/blog/${p.slug}">${esc(p.title)}</a> — ${esc(p.excerpt)}</li>`).join('')}</ul>` })

for (const post of allPosts) {
  const body = `<article><h1>${esc(post.title)}</h1><p>${esc(post.excerpt)}</p>` +
    post.sections.map(b => b.type === 'heading' ? `<h2>${esc(b.text)}</h2>` : b.type === 'list' ? `<ul>${b.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>` : b.type === 'callout' ? `<aside><strong>${esc(b.title)}</strong><p>${esc(b.text)}</p></aside>` : b.type === 'code' ? `<pre>${esc(b.code)}</pre>` : `<p>${esc(b.text)}</p>`).join('') +
    (post.faqs ? `<h2>Frequently asked questions</h2>${post.faqs.map(f => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('')}` : '') + '</article>'
  const schema = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'BlogPosting', headline: post.title, description: post.excerpt, datePublished: post.date, dateModified: post.date, author: person, publisher: person, mainEntityOfPage: `${BASE}/blog/${post.slug}`, image: `${BASE}/og.png` },
    ...(post.faqs ? [{ '@type': 'FAQPage', mainEntity: post.faqs.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []),
  ] }
  page({ path: `/blog/${post.slug}`, title: `${post.title} | Abdullah`, description: post.excerpt, body, schema })
}
console.log(`Prerendered blog index + ${allPosts.length} posts`)
