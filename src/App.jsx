import { useState, useEffect, useRef, lazy, Suspense, useCallback } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { ThemeProvider } from './context/ThemeContext'
import Loading from './components/Loading'
import Navbar from './components/Navbar'
import BottomNav from './components/BottomNav'
import SiteDock from './components/SiteDock'
import Footer from './components/Footer'
import PageTransition from './components/PageTransition'
import CommandMenu from './components/CommandMenu'
import AIAssistantChat from './components/AIAssistantChat'
import './App.css'

const Home = lazy(() => import('./pages/Home'))
const BlogPage = lazy(() => import('./pages/BlogPage'))
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'))
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const OpenSourcePage = lazy(() => import('./pages/OpenSourcePage'))
const LinksPage = lazy(() => import('./pages/LinksPage'))
const ResumePage = lazy(() => import('./pages/ResumePage'))
const NotFound = lazy(() => import('./pages/NotFound'))

function PageFallback() {
  return (
    <div
      style={{
        minHeight: '60dvh',
        background: 'var(--bg-primary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: 28,
          height: 28,
          border: '1.5px solid var(--border-subtle)',
          borderTopColor: 'var(--accent)',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }}
      />
    </div>
  )
}

function ScrollToTop({ lenisRef }) {
  const { pathname } = useLocation()
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, lenisRef])
  return null
}

function AppContent() {
  const [isChatOpen, setIsChatOpen] = useState(false)
  const [isCmdOpen, setIsCmdOpen] = useState(false)
  const lenisRef = useRef(null)
  const rafIdRef = useRef(null)

  const openChat = useCallback(() => setIsChatOpen(true), [])
  const closeChat = useCallback(() => setIsChatOpen(false), [])
  const openCmd = useCallback(() => setIsCmdOpen(true), [])
  const closeCmd = useCallback(() => setIsCmdOpen(false), [])

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      syncTouch: false,
      touchMultiplier: 2,
      infinite: false,
    })

    lenisRef.current = lenis

    function raf(time) {
      lenis.raf(time)
      rafIdRef.current = requestAnimationFrame(raf)
    }
    rafIdRef.current = requestAnimationFrame(raf)

    return () => {
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const location = useLocation()
  const isLinksPage = location.pathname === '/links'

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <ScrollToTop lenisRef={lenisRef} />

      {!isLinksPage && (
        <Navbar onOpenCommandMenu={openCmd} onOpenChat={openChat} />
      )}

      <PageTransition>
        <main id="main-content">
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:id" element={<ProjectDetail />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/open-source" element={<OpenSourcePage />} />
              <Route path="/links" element={<LinksPage />} />
              <Route path="/resume" element={<ResumePage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
      </PageTransition>

      {!isLinksPage && <Footer />}
      {!isLinksPage && <BottomNav onOpenCommandMenu={openCmd} />}
      {!isLinksPage && <SiteDock />}

      <CommandMenu
        isOpen={isCmdOpen}
        onOpen={openCmd}
        onClose={closeCmd}
        onOpenChat={openChat}
      />
      <AIAssistantChat isOpen={isChatOpen} onClose={closeChat} />
    </>
  )
}

function App() {
  const hasVisited = (() => {
    try {
      return !!sessionStorage.getItem('_pv')
    } catch {
      return false
    }
  })()

  const [loading, setLoading] = useState(!hasVisited)

  const handleLoadComplete = useCallback(() => {
    setLoading(false)
  }, [])

  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="app">
          {loading && <Loading onComplete={handleLoadComplete} />}
          <AppContent />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
