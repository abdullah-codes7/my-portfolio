import { useState } from 'react'
import {
  ArrowRight,
  Code2,
  Compass,
  Database,
  Gauge,
  Layers,
  LayoutDashboard,
  RefreshCw,
  Rocket,
  Search,
  ShieldCheck,
  Wand2,
} from 'lucide-react'
import BranchedMenu from './reactbits/BranchedMenu'
import './HowIWork.css'

const DETAILS = {
  brief: {
    step: '01',
    title: 'Brief',
    copy: 'Every engagement starts by pinning down the real problem, the constraints, and what success actually looks like.',
    points: ['Discovery call', 'Scope & constraints', 'Success metrics'],
  },
  audit: {
    step: '01',
    title: 'Audit',
    copy: 'I review the existing product, codebase, or references to find the fastest path to a meaningful result.',
    points: ['Code & UX review', 'Performance baseline', 'Risk list'],
  },
  architecture: {
    step: '02',
    title: 'Architecture',
    copy: 'Data models, routing, and rendering strategy are chosen up front so the interface stays fast as it grows.',
    points: ['System design', 'Data model', 'API contracts'],
  },
  interface: {
    step: '02',
    title: 'Interface',
    copy: 'Layouts and type are built in the real medium, then refined against the actual content and breakpoints.',
    points: ['Responsive layout', 'Design tokens', 'Component system'],
  },
  motion: {
    step: '02',
    title: 'Motion',
    copy: 'Scroll, hover, and route transitions are layered in as compositor-friendly details, never at the cost of frame rate.',
    points: ['Scroll choreography', 'Micro-interactions', 'Reduced-motion paths'],
  },
  frontend: {
    step: '03',
    title: 'Frontend',
    copy: 'The interface is assembled with typed, reusable components and verified against real devices and states.',
    points: ['React / Next.js', 'Accessibility', 'State & edge cases'],
  },
  backend: {
    step: '03',
    title: 'Backend',
    copy: 'APIs, schemas, and integrations are built for reliability first, with clear boundaries and observable failures.',
    points: ['Node & databases', 'Auth & security', 'Integrations'],
  },
  performance: {
    step: '04',
    title: 'Performance',
    copy: 'Bundles, images, and runtime work are measured and trimmed until the experience feels instant.',
    points: ['Core Web Vitals', 'Bundle budget', 'Lazy loading'],
  },
  qa: {
    step: '04',
    title: 'QA',
    copy: 'Cross-browser, responsive, and accessibility passes catch the issues automated checks miss.',
    points: ['Device matrix', 'A11y pass', 'Regression checks'],
  },
  deploy: {
    step: '04',
    title: 'Ship',
    copy: 'Release pipelines, environment config, and analytics are wired so launches are boring and reversible.',
    points: ['CI / CD', 'Preview deploys', 'Monitoring'],
  },
  iterate: {
    step: '05',
    title: 'Iterate',
    copy: 'After launch I use real usage data and feedback to refine the product in focused, measurable passes.',
    points: ['Analytics review', 'Refinement sprints', 'Handoff docs'],
  },
}

const ITEMS = [
  {
    label: 'Discover',
    children: [
      { value: 'brief', label: 'Brief', icon: <Compass size={15} /> },
      { value: 'audit', label: 'Audit', icon: <Search size={15} /> },
    ],
  },
  {
    label: 'Design',
    children: [
      { value: 'architecture', label: 'Architecture', icon: <Layers size={15} /> },
      { value: 'interface', label: 'Interface', icon: <LayoutDashboard size={15} /> },
      { value: 'motion', label: 'Motion', icon: <Wand2 size={15} /> },
    ],
  },
  {
    label: 'Build',
    children: [
      { value: 'frontend', label: 'Frontend', icon: <Code2 size={15} /> },
      { value: 'backend', label: 'Backend', icon: <Database size={15} /> },
    ],
  },
  {
    label: 'Launch',
    children: [
      { value: 'performance', label: 'Performance', icon: <Gauge size={15} /> },
      { value: 'qa', label: 'QA', icon: <ShieldCheck size={15} /> },
      { value: 'deploy', label: 'Ship', icon: <Rocket size={15} /> },
    ],
  },
  {
    label: 'Iterate',
    children: [{ value: 'iterate', label: 'Iterate', icon: <RefreshCw size={15} /> }],
  },
]

export default function HowIWork() {
  const [active, setActive] = useState('brief')
  const detail = DETAILS[active] || DETAILS.brief

  return (
    <section className="arch-band" id="process">
      <div className="arch-shell">
        <div className="arch-panel">
          <div className="arch-head">
            <div className="arch-head-title-group">
              <h2 className="arch-h2">How I work</h2>
              <span className="arch-count">(05 phases)</span>
            </div>
            <span className="arch-eyebrow">
              <span className="arch-eyebrow-dot" aria-hidden="true" />
              Process
            </span>
          </div>

          <div className="hiw-grid">
            <div className="hiw-menu">
              <BranchedMenu
                items={ITEMS}
                defaultOpen={[0]}
                defaultActive="brief"
                onSelect={(value) => setActive(value)}
                color="var(--text-primary)"
                accentColor="var(--text-primary)"
                lineColor="var(--border-hover)"
                width={260}
                rowHeight={34}
                indent={40}
                trunk={14}
                radius={9}
                lineWidth={1.25}
                fontSize={13.5}
                drawDuration={420}
                foldDuration={300}
              />
            </div>

            <div className="hiw-detail" aria-live="polite">
              <span className="hiw-detail-step">{detail.step}</span>
              <h3 className="hiw-detail-title">{detail.title}</h3>
              <p className="hiw-detail-copy">{detail.copy}</p>
              <ul className="hiw-detail-points">
                {detail.points.map((point) => (
                  <li key={point}>
                    <ArrowRight size={13} aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
