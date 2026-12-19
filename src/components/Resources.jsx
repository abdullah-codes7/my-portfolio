import './Resources.css'
const ITEMS = [
  { tag: 'ui components', title: 'Component library', desc: 'Hand-built React components I use in client work — copy, paste, ship.', href: '/projects', cta: 'Browse components' },
  { tag: 'icons', title: 'Hand-drawn icons', desc: 'Crayon-style doodle icons and stickers, free for your next project.', href: '/projects', cta: 'Get the icons' },
]
export default function Resources() {
  return (
    <section className="resources">
      <div className="resources-head"><span>✦ resources</span><h2>Free stuff I made for builders.</h2></div>
      <div className="resources-grid">
        {ITEMS.map((i) => (
          <a key={i.title} className="resource-card" href={i.href}>
            <small>{i.tag}</small><h3>{i.title}</h3><p>{i.desc}</p><b>{i.cta} ↗</b>
          </a>
        ))}
      </div>
    </section>
  )
}
