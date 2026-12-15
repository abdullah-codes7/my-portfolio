import './BrandMark.css'

export default function BrandMark({ size = 28, className = '' }) {
  return (
    <span
      className={`brand-mark${className ? ` ${className}` : ''}`}
      style={{ '--brand-size': `${size}px` }}
      aria-hidden="true"
    >
      <span className="brand-mark-glyph" />
      <span className="brand-mark-dot" />
    </span>
  )
}
