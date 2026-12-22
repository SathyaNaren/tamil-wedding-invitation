import { motion, type HTMLMotionProps } from 'framer-motion'
import type { ReactNode } from 'react'
import { Divider } from '../art/Ornaments'

const ease = [0.2, 0.7, 0.2, 1] as const

/** Scroll-triggered reveal. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  ...rest
}: { children: ReactNode; delay?: number; y?: number; className?: string } & Omit<HTMLMotionProps<'div'>, 'children'>) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1, delay, ease }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  tamil,
  tone = 'dark',
}: {
  eyebrow: string
  title: ReactNode
  tamil?: string
  tone?: 'dark' | 'light'
}) {
  const light = tone === 'light'
  return (
    <div className="mx-auto max-w-3xl text-center">
      <Reveal>
        <p className={`label ${light ? 'text-burgundy' : 'text-gold'}`}>{eyebrow}</p>
      </Reveal>
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.5 }}>
        <motion.h2
          className={`mt-2 font-display text-[clamp(1.9rem,min(6vw,6svh),3.8rem)] font-medium leading-[1.05] ${light ? 'text-maroon' : 'text-ivory'}`}
          variants={{
            hidden: { opacity: 0, y: 30, clipPath: 'inset(0 0 100% 0)' },
            show: { opacity: 1, y: 0, clipPath: 'inset(0 0 -20% 0)', transition: { duration: 1.2, delay: 0.1, ease } },
          }}
        >
          {title}
        </motion.h2>
      </motion.div>
      {tamil && (
        <Reveal delay={0.25}>
          <p className={`tamil mt-1 text-base md:text-lg ${light ? 'text-burgundy/80' : 'text-champagne/80'}`}>{tamil}</p>
        </Reveal>
      )}
      <Reveal delay={0.35}>
        <Divider className="mx-auto mt-3 w-44 md:w-56" />
      </Reveal>
    </div>
  )
}
