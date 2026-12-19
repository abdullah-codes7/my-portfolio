import { useEffect } from 'react'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import Services from '../components/Services'
import Experience from '../components/Experience'
import Stack from '../components/Stack'
import Contact from '../components/Contact'
import SEO from '../components/SEO'
import TestimonialGlobe from '../components/TestimonialGlobe'
import ReviewForm from '../components/ReviewForm'
import { testimonials } from '../data/testimonials'

const homeSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://imabdullah.xyz/#website',
      url: 'https://imabdullah.xyz',
      name: 'Abdullah Portfolio',
      description: 'Websites, web apps, AI chatbots and automation tools for businesses.',
      publisher: { '@id': 'https://imabdullah.xyz/#person' },
    },
    {
      '@type': 'Person',
      '@id': 'https://imabdullah.xyz/#person',
      name: 'Abdullah',
      url: 'https://imabdullah.xyz',
      jobTitle: 'Web Developer & AI Tools Builder',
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
        eyebrow="Testimonials"
        heading="What clients say, from where they say it"
        caption="Kind words from people I have worked with."
      />
      <ArchDivider />
      <ReviewForm />
      <ArchDivider />
      <Experience />
      <ArchDivider />
      <Stack />
      <ArchDivider />
      <Contact />
    </div>
  )
}

export default Home
