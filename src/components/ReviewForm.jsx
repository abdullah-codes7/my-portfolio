import { useState } from 'react'
import './ReviewForm.css'
export default function ReviewForm() {
  const [form, setForm] = useState({ name: '', role: '', company: '', message: '', rating: 5 })
  const [pfp, setPfp] = useState('')
  const [status, setStatus] = useState('')
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  const onPfp = (e) => {
    const f = e.target.files?.[0]; if (!f) return
    const r = new FileReader(); r.onload = () => setPfp(r.result); r.readAsDataURL(f)
  }
  const submit = async (e) => {
    e.preventDefault(); setStatus('sending')
    try {
      const res = await fetch('https://formsubmit.co/ajax/contact@imabdullah.xyz', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: 'New review from ' + form.name, ...form, rating: form.rating + ' stars', pfp: pfp ? 'attached in preview only - ask customer to email photo' : 'none' }),
      })
      if (!res.ok) throw new Error()
      setStatus('sent')
    } catch { setStatus('error') }
  }
  return (
    <section className="review-form-section">
      <div className="review-form-head">
        <span className="review-eyebrow">✎ leave a review</span>
        <h2>Worked with me? Tell people how it went.</h2>
        <p>Your review helps the next client trust the process. Takes 30 seconds.</p>
      </div>
      <div className="review-form-wrap">
        <form className="review-form" onSubmit={submit}>
          <label className="review-pfp">
            {pfp ? <img src={pfp} alt="" /> : <span>{(form.name || '?')[0].toUpperCase()}</span>}
            <input type="file" accept="image/*" onChange={onPfp} hidden />
            <small>add photo</small>
          </label>
          <div className="review-grid">
            <input required placeholder="Your name *" value={form.name} onChange={set('name')} />
            <input placeholder="Your role (e.g. Founder)" value={form.role} onChange={set('role')} />
            <input placeholder="Company / business" value={form.company} onChange={set('company')} />
            <div className="review-stars" aria-label="Rating">
              {[1,2,3,4,5].map((n) => (
                <button type="button" key={n} className={n <= form.rating ? 'on' : ''} onClick={() => setForm({ ...form, rating: n })}>★</button>
              ))}
            </div>
          </div>
          <textarea required rows={4} placeholder="How was working with Abdullah? What did he build for you? *" value={form.message} onChange={set('message')} />
          <button className="review-submit" disabled={status === 'sending' || status === 'sent'}>
            {status === 'sent' ? 'Review sent ✓ Thank you!' : status === 'sending' ? 'Sending…' : 'Send review'}
          </button>
          {status === 'error' && <p className="review-error">Could not send. Email it to contact@imabdullah.xyz instead.</p>}
        </form>
        <aside className="review-preview">
          <span>live preview</span>
          <div className="review-card">
            <div className="review-card-stars">{'★'.repeat(form.rating)}{'☆'.repeat(5 - form.rating)}</div>
            <p>{form.message || 'Your kind words will appear here…'}</p>
            <div className="review-card-who">
              {pfp ? <img src={pfp} alt="" /> : <span className="review-avatar">{(form.name || '?')[0].toUpperCase()}</span>}
              <div><b>{form.name || 'Your name'}</b><small>{[form.role, form.company].filter(Boolean).join(' · ') || 'Your role'}</small></div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
