import { GitHubCalendar } from 'react-github-calendar'
import { ArrowUpRight } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import { profile } from '../data/profile'
import './GitHubActivity.css'

export default function GitHubActivity() {
  const { theme } = useTheme()

  return (
    <section className="arch-band" aria-label="GitHub Contributions">
      <div className="arch-shell">
        <div className="arch-panel arch-panel--tight">
          <div className="gh-header">
            <span className="arch-eyebrow">
              <span className="arch-eyebrow-dot" aria-hidden="true" />
              Open Source Activity
            </span>
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="arch-head-link"
            >
              <span>@{profile.githubUsername}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>

          <div className="gh-calendar-scroll">
            <GitHubCalendar
              username={profile.githubUsername}
              colorScheme={theme === 'light' ? 'light' : 'dark'}
              blockSize={11}
              blockMargin={4}
              fontSize={12}
              theme={{
                light: ['#ebedf0', '#d4d4d8', '#a1a1aa', '#52525b', '#27272a'],
                dark: ['#151518', '#2a2a30', '#45454d', '#71717a', '#d4d4d8'],
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
