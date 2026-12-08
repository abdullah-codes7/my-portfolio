export const blogCategories = ['All', 'UI & Motion', 'AI & AEO', 'Engineering', 'Web3']

export const allPosts = [
  {
    slug: '60fps-scroll-motion-systems',
    title: 'Designing 60fps Scroll Motion Without Killing Mobile Battery',
    excerpt: 'How replacing React-state scroll listeners with CSS custom properties, IntersectionObserver, and transform-only compositing eliminates layout thrash.',
    category: 'UI & Motion',
    date: '2026-11-18',
    readingTime: '6 min read',
    featured: true,
    coverTheme: 'motion',
    coverCode: 'transform: translate3d(0, calc(var(--sp) * -40px), 0)',
    tags: ['React', 'CSS', 'Performance', 'GSAP'],
    sections: [
      {
        type: 'paragraph',
        text: 'Most portfolio scroll jitter happens for a single reason: updating React state inside a raw window scroll listener. Every pixel of scroll triggers a component re-render, reconciles child trees, and forces the browser main thread to recalculate styles.',
      },
      {
        type: 'heading',
        text: 'Move continuous scroll values out of React state',
      },
      {
        type: 'paragraph',
        text: 'When driving parallax or hero fade effects, write a single normalized progress number (0 to 1) into a CSS custom property inside a requestAnimationFrame guard. Let CSS calc() handle opacity and transform directly on the compositor thread.',
      },
      {
        type: 'code',
        language: 'js',
        code: `let raf = 0;
const onScroll = () => {
  if (raf) return;
  raf = requestAnimationFrame(() => {
    raf = 0;
    const progress = Math.min(window.scrollY / (window.innerHeight || 1), 1);
    heroRef.current?.style.setProperty('--sp', progress.toFixed(4));
  });
};`,
      },
      {
        type: 'callout',
        title: 'Rule of thumb',
        text: 'Never animate top, left, width, or height on scroll. Stick strictly to transform and opacity, and always pause heavy background video when the element leaves the viewport.',
      },
      {
        type: 'heading',
        text: 'Respect reduced motion and data saver modes',
      },
      {
        type: 'paragraph',
        text: 'Checking prefers-reduced-motion and navigator.connection.saveData before mounting large video or particle layers protects both accessibility and mobile bandwidth on first load.',
      },
    ],
  },
  {
    slug: 'artificial-engine-optimization-aeo-guide',
    title: 'Artificial Engine Optimization: How Websites Get Cited by AI Search',
    excerpt: 'Practical structural patterns, JSON-LD knowledge graphs, and clean markdown endpoints that help answer engines understand and cite your product.',
    category: 'AI & AEO',
    date: '2026-10-29',
    readingTime: '7 min read',
    featured: true,
    coverTheme: 'aeo',
    coverCode: '"@type": "SoftwareApplication", "citationReady": true',
    tags: ['AEO', 'GEO', 'Schema.org', 'AI Search'],
    sections: [
      {
        type: 'paragraph',
        text: 'Traditional SEO optimizes for ten blue links. Artificial Engine Optimization (AEO) and Generative Engine Optimization (GEO) focus on how models like ChatGPT, Perplexity, and Claude retrieve, verify, and synthesize facts from your pages.',
      },
      {
        type: 'heading',
        text: '1. Explicit entity graphs via JSON-LD',
      },
      {
        type: 'paragraph',
        text: 'Answer engines rely heavily on unambiguous entity linking. Connecting your WebSite, Person or Organization, and SoftwareApplication schemas with consistent @id URIs removes guesswork about who built what.',
      },
      {
        type: 'list',
        items: [
          'Keep one canonical URL per topic with direct, declarative answers near the top of the page.',
          'Expose structured technical specs in clean HTML tables or definition lists rather than images.',
          'Provide crisp summaries and real metrics instead of vague marketing slogans.',
        ],
      },
      {
        type: 'heading',
        text: '2. Machine-readable endpoints alongside rich UI',
      },
      {
        type: 'paragraph',
        text: 'Exposing clean text or markdown summaries (like llms.txt or structured documentation routes) makes your portfolio and documentation trivial for coding agents and retrieval crawlers to parse accurately.',
      },
    ],
  },
  {
    slug: 'high-trust-fintech-interfaces-nextjs',
    title: 'Building High-Trust Fintech Interfaces in Next.js and TypeScript',
    excerpt: 'Why restraint, tabular numbers, clear contrast hierarchy, and predictable states matter more than flashy visual noise in financial products.',
    category: 'Engineering',
    date: '2026-09-14',
    readingTime: '5 min read',
    featured: false,
    coverTheme: 'fintech',
    coverCode: 'font-variant-numeric: tabular-nums; letter-spacing: -0.02em;',
    tags: ['Next.js', 'TypeScript', 'Design Systems'],
    sections: [
      {
        type: 'paragraph',
        text: 'When designing and shipping WHITE Fintech, the primary constraint was trust. Users evaluating financial infrastructure notice jittery numbers, low-contrast text, and ambiguous button states immediately.',
      },
      {
        type: 'heading',
        text: 'Typography and numerical alignment',
      },
      {
        type: 'paragraph',
        text: 'Always enable tabular numerals (font-variant-numeric: tabular-nums) on clocks, balances, timestamps, and metrics so digits never jump horizontally as values update.',
      },
      {
        type: 'callout',
        title: 'Design discipline',
        text: 'One crisp border hairline and clear spatial hierarchy almost always communicate more authority than multi-layered drop shadows and neon gradients.',
      },
      {
        type: 'heading',
        text: 'Predictable loading and error boundaries',
      },
      {
        type: 'paragraph',
        text: 'Every interactive action—especially forms and API mutations—needs explicit loading, inline validation, and actionable error recovery without silent drops.',
      },
    ],
  },
  {
    slug: 'verifiable-state-web3-architecture',
    title: 'Full Stack Architecture for Verifiable Web3 & Off-Chain Indexing',
    excerpt: 'Bridging Solidity smart contracts, event indexing, and responsive React frontends without forcing users through slow RPC bottlenecks.',
    category: 'Web3',
    date: '2026-08-03',
    readingTime: '8 min read',
    featured: false,
    coverTheme: 'web3',
    coverCode: 'event StateAnchored(address indexed actor, bytes32 root);',
    tags: ['Solidity', 'PostgreSQL', 'Node.js', 'Web3'],
    sections: [
      {
        type: 'paragraph',
        text: 'Querying raw blockchain RPC nodes directly from client components creates sluggish UIs and fragile error states. A reliable dApp architecture treats the chain as the settlement layer while serving fast indexed state from a database.',
      },
      {
        type: 'heading',
        text: 'Separate writes from reads cleanly',
      },
      {
        type: 'list',
        items: [
          'Keep on-chain smart contracts minimal: store hashes, roots, and ownership transitions rather than verbose strings.',
          'Index emitted events into PostgreSQL or The Graph so list views and filters resolve in milliseconds.',
          'Show optimistic pending states with transaction links until block finality confirms.',
        ],
      },
      {
        type: 'paragraph',
        text: 'Combining familiar full-stack caching patterns with cryptographic verification gives users Web2 speed backed by on-chain guarantees.',
      },
    ],
  },
]
