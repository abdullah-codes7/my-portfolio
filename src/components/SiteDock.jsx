import FloatingDock from './ui/FloatingDock'
import { dockItems } from '../data/dock'
import './SiteDock.css'

export default function SiteDock({ className = '' }) {
  return (
    <div className={`site-dock ${className}`.trim()}>
      <FloatingDock items={dockItems} />
    </div>
  )
}
