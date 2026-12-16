import './BrandMark.css'

export default function BrandMark({ size = 28, className = '' }) {
  return (
    <span
      className={`brand-mark${className ? ` ${className}` : ''}`}
      style={{ '--brand-size': `${size}px` }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="brand-mark-svg" focusable="false">
        <rect x="2" y="2" width="60" height="60" rx="16" className="brand-mark-tile" />
        <path
          d="M20 46 V31 a12 12 0 0 1 24 0 V46"
          fill="none"
          className="brand-mark-arch"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path d="M20 39 H44" fill="none" className="brand-mark-arch" strokeWidth="6.5" strokeLinecap="round" />
        <circle cx="47" cy="17" r="5" className="brand-mark-accent" />
      </svg>
    </span>
  )
}
