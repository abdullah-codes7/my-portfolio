import { useEffect } from 'react'
import Hero from '../components/Hero'
import GitHubActivity from '../components/GitHubActivity'
import BlogSection from '../components/BlogSection'
import Projects from '../components/Projects'
import Services from '../components/Services'
import Experience from '../components/Experience'
import Stack from '../components/Stack'
import Contact from '../components/Contact'
import SEO from '../components/SEO'
import TestimonialGlobe from '../components/TestimonialGlobe'
import { testimonials } from '../data/testimonials'

const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://imabdullah.xyz/#website',
      url: 'https://imabdullah.xyz',
      name: 'Abdullah Portfolio',
      description: 'Full Stack Developer building web applications, AI systems, and writing engineering articles.',
      publisher: { '@id': 'https://imabdullah.xyz/#person' },
    },
    {
      '@type': 'Person',
      '@id': 'https://imabdullah.xyz/#person',
      name: 'Abdullah',
      url: 'https://imabdullah.xyz',
      jobTitle: 'Full Stack Developer',
      image: 'https://imabdullah.xyz/og.png',
      sameAs: [
        'https://github.com/abdullah-codes7',
        'https://twitter.com/abdullah_codes7',
      ],
    },
  ],
}

function ArchDivider() {
  return (
    <div className="arch-divider" aria-hidden="true">
      <div className="arch-divider-inner" />
    </div>
  )
}

function Home() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="home-arch-flow">
      <SEO schema={homeSchema} />
      <Hero />
      <ArchDivider />
      <Services />
      <ArchDivider />
      <Projects />
      <ArchDivider />
      <TestimonialGlobe
        items={testimonials}
        eyebrow="Demo reviews"
        heading="What clients say, from where they say it"
        caption="Demo reviews for now. Real client reviews will replace these."
      />
      <ArchDivider />
      <Experience />
      <ArchDivider />
      <Stack />
      <ArchDivider />
      <BlogSection />
      <ArchDivider />
      <GitHubActivity />
      <ArchDivider />
      <Contact />
    </div>
  )
}

export default Home
