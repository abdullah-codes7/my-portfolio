import {
  Bot,
  Boxes,
  Cloud,
  LayoutDashboard,
  Network,
  PenTool,
  Search,
  Sparkles,
  Workflow,
  Zap,
  Spline,
} from 'lucide-react'
import {
  SiChainlink,
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFigma,
  SiFramer,
  SiGit,
  SiGithub,
  SiGreensock,
  SiIpfs,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSolidity,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
} from 'react-icons/si'
import './TechIcon.css'

const TECH_ICONS = {
  React: { Icon: SiReact, color: '#087EA4', dark: '#61DAFB' },
  'Next.js': { Icon: SiNextdotjs, color: '#111827', dark: '#F9FAFB' },
  TypeScript: { Icon: SiTypescript, color: '#3178C6', dark: '#60A5FA' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#0891B2', dark: '#22D3EE' },
  GSAP: { Icon: SiGreensock, color: '#5C7A00', dark: '#A3E635' },
  Lenis: { Icon: Spline, color: 'var(--accent)', dark: 'var(--accent)' },
  Vite: { Icon: SiVite, color: '#5B5BD6', dark: '#A5B4FC' },
  'Node.js': { Icon: SiNodedotjs, color: '#3C873A', dark: '#7CCB5A' },
  Express: { Icon: SiExpress, color: '#111827', dark: '#E5E7EB' },
  Python: { Icon: SiPython, color: '#2F6F9F', dark: '#7DD3FC' },
  FastAPI: { Icon: SiFastapi, color: '#00897B', dark: '#2DD4BF' },
  PostgreSQL: { Icon: SiPostgresql, color: '#336791', dark: '#93B4FF' },
  MongoDB: { Icon: SiMongodb, color: '#3F8F3F', dark: '#86EFAC' },
  Supabase: { Icon: SiSupabase, color: '#1F9D6A', dark: '#3FCF8E' },
  Solidity: { Icon: SiSolidity, color: '#374151', dark: '#CBD5E1' },
  Clarity: { Icon: Boxes, color: '#4F46E5', dark: '#A5B4FC' },
  IPFS: { Icon: SiIpfs, color: '#3A9BA5', dark: '#65C2CB' },
  Chainlink: { Icon: SiChainlink, color: '#375BD2', dark: '#8AA4FF' },
  'The Graph': { Icon: Network, color: '#6747ED', dark: '#B4A4FF' },
  'AEO / GEO': { Icon: Search, color: 'var(--accent)', dark: 'var(--accent)' },
  Docker: { Icon: SiDocker, color: '#1D7FCC', dark: '#38BDF8' },
  AWS: { Icon: Cloud, color: '#B45309', dark: '#FBBF24' },
  Vercel: { Icon: SiVercel, color: '#111827', dark: '#F9FAFB' },
  Git: { Icon: SiGit, color: '#D93A1F', dark: '#FB923C' },
  GitHub: { Icon: SiGithub, color: '#111827', dark: '#F9FAFB' },
  Figma: { Icon: SiFigma, color: '#D63A11', dark: '#FB7185' },
  'Framer Motion': { Icon: SiFramer, color: '#111827', dark: '#F9FAFB' },
  'Web Design': { Icon: PenTool, color: 'var(--accent)', dark: 'var(--accent)' },
  'UI/UX': { Icon: LayoutDashboard, color: 'var(--accent)', dark: 'var(--accent)' },
  'Schema / SEO': { Icon: Search, color: 'var(--accent)', dark: 'var(--accent)' },
  'AI Agents': { Icon: Sparkles, color: 'var(--accent)', dark: 'var(--accent)' },
  'LLM APIs': { Icon: Sparkles, color: 'var(--accent)', dark: 'var(--accent)' },
  Chatbots: { Icon: Bot, color: 'var(--accent)', dark: 'var(--accent)' },
  RAG: { Icon: Search, color: 'var(--accent)', dark: 'var(--accent)' },
  n8n: { Icon: Workflow, color: '#D93A1F', dark: '#FB7185' },
  Automation: { Icon: Zap, color: 'var(--accent)', dark: 'var(--accent)' },
  AEO: { Icon: Search, color: 'var(--accent)', dark: 'var(--accent)' },
  GEO: { Icon: Search, color: 'var(--accent)', dark: 'var(--accent)' },
}

function TechIcon({ name, size = 13, className = '' }) {
  const entry = TECH_ICONS[name]
  if (!entry) return null

  const { Icon, color, dark } = entry

  return (
    <span
      className={`tech-icon ${className}`.trim()}
      style={{ '--tech-color': color, '--tech-color-dark': dark || color }}
      aria-hidden="true"
    >
      <Icon size={size} />
    </span>
  )
}

export default TechIcon
