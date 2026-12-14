import { BookOpen, FolderKanban, Home, Mail, UserRound } from 'lucide-react'

export const dockItems = [
  {
    title: 'Home',
    href: '/',
    color: '#2563eb',
    colorDark: '#7cb3ff',
    icon: <Home size={24} aria-hidden="true" />,
  },
  {
    title: 'Work',
    href: '/projects',
    color: '#b45309',
    colorDark: '#fbbf24',
    icon: <FolderKanban size={24} aria-hidden="true" />,
  },
  {
    title: 'Blog',
    href: '/blog',
    color: '#db2777',
    colorDark: '#f9a8d4',
    icon: <BookOpen size={24} aria-hidden="true" />,
  },
  {
    title: 'About',
    href: '/about',
    color: '#7c3aed',
    colorDark: '#c4b5fd',
    icon: <UserRound size={24} aria-hidden="true" />,
  },
  {
    title: 'Contact',
    href: '/contact',
    color: '#0f766e',
    colorDark: '#5eead4',
    icon: <Mail size={24} aria-hidden="true" />,
  },
]
