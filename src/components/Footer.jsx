import { useEffect } from 'react'
import { profile } from '../data/profile'
import DoodleCrewFooter from './ui/DoodleCrewFooter'
import './Footer.css'

const COLUMNS = [
  {
    title: 'Explore',
    links: [
      { label: 'Home', href: '/' },
      { label: 'Projects', href: '/projects' },
      { label: 'About', href: '/about' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Writing',
    links: [
      { label: 'Blog', href: '/blog' },
      { label: 'Open Source', href: '/open-source' },
      { label: 'Resume', href: '/resume' },
      { label: 'Links', href: '/links' },
    ],
  },
  {
    title: 'Elsewhere',
    links: [
      { label: 'GitHub', href: profile.socials.github },
      { label: 'X / Twitter', href: profile.socials.x },
      { label: 'Email', href: profile.socials.email },
      { label: 'Website', href: profile.website },
    ],
  },
  {
    title: 'Details',
    links: [
      { label: 'Availability', href: '/contact' },
      { label: 'Resume', href: '/resume' },
      { label: 'Open Source', href: '/open-source' },
      { label: 'Quick Links', href: '/links' },
    ],
  },
]

const LEGAL = [
  { label: 'Resume', href: '/resume' },
  { label: 'Open Source', href: '/open-source' },
  { label: 'Links', href: '/links' },
]

const SOCIALS = [
  { label: 'GitHub', href: profile.socials.github },
  { label: 'X', href: profile.socials.x },
  { label: 'Email', href: profile.socials.email },
]

const CREW = [
  { kind: 'yeti', letter: 0, seat: 'front', offset: -0.32, name: 'Bruno', says: "Let's build something." },
  { kind: 'bird', letter: 1, seat: 'top', offset: 0.02, name: 'Pip', says: 'Say hi by email.' },
  { kind: 'mushroom', letter: 2, seat: 'front', offset: 0.12, scale: 0.95, name: 'Morel', says: 'Docs are a feature.' },
  { kind: 'kid', letter: 4, seat: 'top', offset: -0.05, name: 'Juno', says: 'The view is better up here.' },
  { kind: 'ghost', letter: 6, seat: 'behind', offset: 0, name: 'Boo', says: 'Boo! Scroll back up?' },
  { kind: 'cat', letter: 7, seat: 'front', offset: 0.42, flip: true, name: 'Patch', says: 'Nice cursor.' },
]

const DOODLES = ['star', 'sparkle', 'bolt', 'heart', 'spiral', 'plane']

export default function Footer() {
  useEffect(() => {
    const footer = document.querySelector('footer.dcf')
    if (!footer) return undefined
    const io = new IntersectionObserver(
      ([entry]) => {
        document.body.classList.toggle('footer-visible', entry.isIntersecting)
      },
      { threshold: 0.06 },
    )
    io.observe(footer)
    return () => {
      io.disconnect()
      document.body.classList.remove('footer-visible')
    }
  }, [])

  return (
    <DoodleCrewFooter
      className="af-doodle"
      wordmark="ABDULLAH"
      brand="abdullah"
      blurb="Full stack developer and technical writer building fast, thoughtful web products and AI tools."
      tagline=""
      columns={COLUMNS}
      actions={[]}
      copyright={`© ${new Date().getFullYear()} Abdullah. Built with React, Vite & too much coffee.`}
      legal={LEGAL}
      socials={SOCIALS}
      crew={CREW}
      doodles={DOODLES}
      doodleCount={10}
      palette={{
        background: 'var(--bg-primary)',
        ink: 'var(--text-primary)',
        accent: 'var(--accent)',
      }}
      fontFamily='"Space Grotesk", system-ui, sans-serif'
      serifFamily='"Plus Jakarta Sans", system-ui, sans-serif'
      tracking={-0.03}
      height="680px"
    />
  )
}
