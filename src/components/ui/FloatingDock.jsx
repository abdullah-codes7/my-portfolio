import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react'
import { Menu, X } from 'lucide-react'
import { playDockClick } from '../../lib/dockSound'
import { cn } from '../../lib/utils'
import './FloatingDock.css'

const SPRING = { mass: 0.1, stiffness: 150, damping: 12 }
const DISTANCE = [-150, 0, 150]
const ITEM_SIZE = [40, 80, 40]
const ICON_SIZE = [20, 40, 20]

function DockLink({ href, title, className, children }) {
  const internal = href.startsWith('/')
  const handleClick = () => playDockClick()

  if (internal) {
    return (
      <Link to={href} className={className} aria-label={title} onClick={handleClick}>
        {children}
      </Link>
    )
  }

  const external = href.startsWith('http')
  return (
    <a
      href={href}
      className={className}
      aria-label={title}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      onClick={handleClick}
    >
      {children}
    </a>
  )
}

export const FloatingDock = ({ items, desktopClassName, mobileClassName }) => (
  <>
    <FloatingDockDesktop items={items} className={desktopClassName} />
    <FloatingDockMobile items={items} className={mobileClassName} />
  </>
)

const FloatingDockMobile = ({ items, className }) => {
  const [open, setOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  const toggle = () => {
    playDockClick()
    setOpen((value) => !value)
  }

  return (
    <div className={cn('fdock-mobile', className)}>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fdock-mobile-items"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
          >
            {items.map((item, idx) => (
              <motion.div
                key={item.title}
                className="fdock-mobile-item"
                initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                transition={
                  reduceMotion
                    ? { duration: 0 }
                    : {
                        delay: (items.length - 1 - idx) * 0.05,
                        type: 'spring',
                        stiffness: 320,
                        damping: 24,
                      }
                }
              >
                <DockLink href={item.href} title={item.title} className="fdock-mobile-link">
                  <span
                    className="fdock-glyph"
                    style={{ '--dock-color': item.color, '--dock-color-dark': item.colorDark }}
                  >
                    <span className="fdock-mobile-icon">{item.icon}</span>
                  </span>
                </DockLink>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className="fdock-mobile-trigger"
        onClick={toggle}
        aria-label={open ? 'Close quick links' : 'Open quick links'}
        aria-expanded={open}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={open ? 'close' : 'menu'}
            className="fdock-mobile-trigger-icon"
            initial={reduceMotion ? false : { opacity: 0, rotate: -30 }}
            animate={{ opacity: 1, rotate: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, rotate: 30 }}
            transition={{ duration: reduceMotion ? 0 : 0.14 }}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  )
}

const FloatingDockDesktop = ({ items, className }) => {
  const mouseX = useMotionValue(Infinity)

  return (
    <motion.nav
      aria-label="Quick links"
      onMouseMove={(event) => mouseX.set(event.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn('fdock-desktop', className)}
    >
      {items.map((item) => (
        <IconContainer mouseX={mouseX} key={item.title} {...item} />
      ))}
    </motion.nav>
  )
}

function IconContainer({ mouseX, title, icon, href, color, colorDark }) {
  const ref = useRef(null)
  const [hovered, setHovered] = useState(false)
  const reduceMotion = useReducedMotion()

  const distance = useTransform(mouseX, (value) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 }
    return value - bounds.x - bounds.width / 2
  })

  const sizeTransform = useTransform(distance, DISTANCE, ITEM_SIZE)
  const iconTransform = useTransform(distance, DISTANCE, ICON_SIZE)
  const width = useSpring(sizeTransform, SPRING)
  const height = useSpring(sizeTransform, SPRING)
  const iconWidth = useSpring(iconTransform, SPRING)
  const iconHeight = useSpring(iconTransform, SPRING)

  return (
    <DockLink href={href} title={title} className="fdock-item-link">
      <motion.div
        ref={ref}
        className="fdock-item"
        style={{
          width: reduceMotion ? 48 : width,
          height: reduceMotion ? 48 : height,
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <AnimatePresence>
          {hovered && (
            <motion.span
              className="fdock-tooltip"
              initial={reduceMotion ? false : { opacity: 0, y: 8, x: '-50%' }}
              animate={{ opacity: 1, y: 0, x: '-50%' }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 4, x: '-50%' }}
              transition={{ duration: reduceMotion ? 0 : 0.15 }}
            >
              {title}
            </motion.span>
          )}
        </AnimatePresence>
        <motion.span
          className="fdock-icon"
          style={{
            width: reduceMotion ? 22 : iconWidth,
            height: reduceMotion ? 22 : iconHeight,
          }}
        >
          <span
            className="fdock-glyph"
            style={{ '--dock-color': color, '--dock-color-dark': colorDark }}
          >
            {icon}
          </span>
        </motion.span>
      </motion.div>
    </DockLink>
  )
}

export default FloatingDock
