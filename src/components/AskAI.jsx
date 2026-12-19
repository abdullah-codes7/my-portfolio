import { useState, useRef, useEffect } from 'react'
import { SiOpenai, SiClaude, SiPerplexity } from 'react-icons/si'
import { Copy, Check, ArrowUpRight } from 'lucide-react'
import './AskAI.css'
const PROMPT = "Hi! I'm on Abdullah's portfolio (https://www.imabdullah.xyz). Based on this page, introduce him: what he builds (websites, web apps & AI tools for businesses), his stack, and what he is looking for (new client projects)."
const PROVIDERS = [
  { name: 'ChatGPT', Icon: SiOpenai, color: 'inherit', url: (q) => 'https://chatgpt.com/?q=' + q },
  { name: 'Claude', Icon: SiClaude, color: '#D97757', url: (q) => 'https://claude.ai/new?q=' + q },
  { name: 'Grok', Icon: null, color: 'inherit', url: (q) => 'https://grok.com/?q=' + q },
  { name: 'Perplexity', Icon: SiPerplexity, color: '#20B8CD', url: (q) => 'https://www.perplexity.ai/search?q=' + q },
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
                {p.Icon ? <p.Icon size={18} style={{ color: p.color }} /> : <span className="askai-grok">𝕏</span>}{p.name}<ArrowUpRight size={15} className="askai-arrow" />
              </a>
            ))}
          </div>
          <button className="askai-copy" onClick={copy}>{copied ? <><Check size={15}/> copied</> : <><Copy size={15}/> copy the prompt</>}</button>
        </div>
      )}
      <button className={'askai-trigger' + (open ? ' is-open' : '')} onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Ask an AI about Abdullah" title="ask an ai">
        <span className="askai-label">ask an ai</span>
        <span className="askai-blob"><span className="askai-eye" /><span className="askai-eye" /></span>
      </button>
    </div>
  )
}
