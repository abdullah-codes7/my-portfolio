import { profile } from '../data/profile'
import TechHeading from './TechHeading'
import TechIcon from './TechIcon'
import './Stack.css'

function Stack() {
  return (
    <section className="arch-band" id="stack">
      <div className="arch-shell">
        <div className="arch-panel stack-head-wrap">
          <div className="arch-head stack-head">
            <div className="arch-head-title-group">
              <TechHeading text="Stack" className="arch-h2" />
            </div>
            <span className="arch-eyebrow">Core Tooling</span>
          </div>
        </div>

        <div className="stack-table">
          {profile.stackGroups.map((group) => (
            <div key={group.index} className="stack-row">
              <div className="stack-row-label">
                <span className="stack-row-index">{group.index}</span>
                <span className="stack-row-title">{group.title}</span>
              </div>
              <div className="stack-row-items">
                {group.items.map((item) => (
                  <span key={item} className="arch-tag stack-pill">
                    <TechIcon name={item} />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Stack
