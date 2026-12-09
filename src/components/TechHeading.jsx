import TechText from './reactbits/TechText'
import './TechHeading.css'

export default function TechHeading({
  text,
  as: Tag = 'h2',
  size = 30,
  weight = 600,
  letterSpacing = -0.025,
  className = '',
}) {
  return (
    <Tag
      className={`tech-heading ${className}`.trim()}
      style={{ fontSize: `${size}px`, fontWeight: weight, letterSpacing: `${letterSpacing}em` }}
    >
      <span className="tech-heading-label" aria-hidden="true">
        {text}
      </span>
      <TechText
        text={text}
        fontWeight={weight}
        fontSize={size}
        letterSpacing={letterSpacing}
        align="left"
        reveal="letter"
        sweep={false}
        selection={false}
        labels={false}
        specks={0}
        draggable={false}
        clickKick={false}
        intro="none"
        guides={false}
        className="tech-heading-canvas"
      />
    </Tag>
  )
}
