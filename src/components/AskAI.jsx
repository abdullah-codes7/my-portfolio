import { useState, useRef, useEffect } from 'react'
import './AskAI.css'
const PROMPT = "Hi! I'm on Abdullah's portfolio (https://www.imabdullah.xyz). Based on this page, introduce him: what he builds (websites, web apps & AI tools for businesses), his stack, and what he is looking for (new client projects)."
const PROVIDERS = [
  { name: 'ChatGPT', color: '#10a37f', url: (q) => 'https://chatgpt.com/?q=' + q },
  { name: 'Claude', color: '#d97757', url: (q) => 'https://claude.ai/new?q=' + q },
  { name: 'Grok', color: '#1b1917', url: (q) => 'https://grok.com/?q=' + q },
  { name: 'Perplexity', color: '#20808d', url: (q) => 'https://www.perplexity.ai/search?q=' + q },
]
export default function AskAI() {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    const onDoc = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', onDoc); document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey) }
  }, [])
  const copy = async () => {
    try { await navigator.clipboard.writeText(PROMPT); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch {}
  }
  const q = encodeURIComponent(PROMPT)
  return (
    <div className="askai" ref={ref}>
      {open && (
        <div className="askai-card" role="dialog" aria-label="Ask an AI about Abdullah">
          <h3>ask an ai about me</h3>
          <p>a fresh perspective, from your favorite assistant.</p>
          <div className="askai-providers">
            {PROVIDERS.map((p) => (
              <a key={p.name} href={p.url(q)} target="_blank" rel="noreferrer">
                <span className="askai-dot" style={{ background: p.color }} />{p.name}<span className="askai-arrow">↗</span>
              </a>
            ))}
          </div>
          <button className="askai-copy" onClick={copy}>{copied ? 'copied ✓' : 'copy the prompt'}</button>
        </div>
      )}
      <button className={'askai-trigger' + (open ? ' is-open' : '')} onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Ask an AI about Abdullah" title="ask an ai">
        <span className="askai-blob"><span className="askai-eye" /><span className="askai-eye" /></span>
        <span className="askai-label">ask an ai</span>
      </button>
    </div>
  )
}
