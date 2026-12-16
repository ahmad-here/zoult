'use client'

/**
 * Framer Motion building blocks (package: `motion`).
 * Every animation respects the visitor's reduced-motion setting through MotionProvider.
 */
import { useRef, type ReactNode } from 'react'
import { MotionConfig, motion, useScroll, useSpring, type Variants } from 'motion/react'

export const EASE = [0.22, 1, 0.36, 1] as const

// Fixed lookup so each motion element is created once, not on every render.
const TAGS = {
  div: motion.div,
  li: motion.li,
  ul: motion.ul,
  ol: motion.ol,
  section: motion.section,
  dl: motion.dl,
  p: motion.p,
} as unknown as Record<Tag, typeof motion.div>
type Tag = 'div' | 'li' | 'ul' | 'ol' | 'section' | 'dl' | 'p'

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={{ duration: 0.7, ease: EASE }}>
      {children}
    </MotionConfig>
  )
}

/** Fades and lifts its content into place the first time it scrolls into view. */
export function Reveal({ children, className, delay = 0, y = 24, as = 'div' }: { children: ReactNode; className?: string; delay?: number; y?: number; as?: Tag }) {
  const C = TAGS[as]
  return (
    <C
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.85, ease: EASE, delay }}
    >
      {children}
    </C>
  )
}

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
}
const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
}
// 3D flip-up: the item swings up from below the page plane.
const flip: Variants = {
  hidden: { opacity: 0, y: 50, rotateX: -55, transformPerspective: 900 },
  show: { opacity: 1, y: 0, rotateX: 0, transformPerspective: 900, transition: { duration: 0.95, ease: EASE } },
}

/** Parent that reveals its StaggerItem children one after another. */
export function Stagger({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: Tag }) {
  const C = TAGS[as]
  return (
    <C className={className} variants={container} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.12 }}>
      {children}
    </C>
  )
}

export function StaggerItem({ children, className, as = 'div', effect = 'rise' }: { children: ReactNode; className?: string; as?: Tag; effect?: 'rise' | 'flip' }) {
  const C = TAGS[as]
  return (
    <C className={className} variants={effect === 'flip' ? flip : rise} style={effect === 'flip' ? { transformOrigin: '50% 100%' } : undefined}>
      {children}
    </C>
  )
}

/** Tilts its content in 3D towards the mouse pointer (mouse only; touch is left alone). */
export function Tilt({ children, className, max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const spring = { stiffness: 180, damping: 18, mass: 0.6 }
  const rx = useSpring(0, spring)
  const ry = useSpring(0, spring)
  return (
    <motion.div
      className={className}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000, transformStyle: 'preserve-3d' }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        ry.set(((e.clientX - r.left) / r.width - 0.5) * max * 2)
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2)
      }}
      onPointerLeave={() => {
        rx.set(0)
        ry.set(0)
      }}
    >
      {children}
    </motion.div>
  )
}

/** Headline whose words rise out of a mask one by one on page load. */
export function SplitHeadline({ text, id, className }: { text: string; id?: string; className?: string }) {
  const words = text.split(' ')
  return (
    <h1 id={id} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="inline-block overflow-hidden align-top pb-[0.1em] -mb-[0.1em]">
            <motion.span
              className="inline-block"
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.1 + i * 0.055 }}
            >
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 && ' '}
        </span>
      ))}
    </h1>
  )
}

/** A neon line that fills as its section scrolls past. */
export function ScrollLine({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'start 25%'] })
  const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 28 })
  return (
    <div ref={ref} className={`h-px bg-white/10 ${className.includes('absolute') ? '' : 'relative'} ${className}`} aria-hidden="true">
      <motion.div className="absolute inset-0 bg-neon origin-left shadow-[0_0_12px_rgb(180_227_0/0.8)]" style={{ scaleX }} />
    </div>
  )
}

/**
 * Card wrapper with a soft neon light that follows the cursor (see .spotlight in globals.css).
 * Writes CSS variables straight to the element, so moving the mouse never re-renders React.
 */
export function Spotlight({ children, className = '', as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'li' | 'article' }) {
  const C = as
  return (
    <C
      className={`spotlight ${className}`}
      onPointerMove={(e: React.PointerEvent<HTMLElement>) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
      }}
    >
      {children}
    </C>
  )
}
