import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type FooterContactLineProps = {
  children: ReactNode
  href?: string
  tag?: string
  delay?: number
}

export function FooterContactLine({
  children,
  href,
  tag,
  delay = 0,
}: FooterContactLineProps) {
  const body = (
    <span className="footer-contact-text relative z-[1] block text-[14px] leading-[1.55] text-fg-dim transition-[transform,color] duration-300 group-hover:translate-x-1.5 group-hover:text-fg">
      {children}
    </span>
  )

  return (
    <motion.div
      className="group relative overflow-hidden border-l border-transparent py-2 pl-4 transition-[border-color] duration-300 hover:border-gc-blue-gl/60"
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      {tag && (
        <span className="mb-1 block font-mono text-[9px] tracking-[0.2em] text-fg-faint uppercase">
          {tag}
        </span>
      )}
      <span
        className="footer-contact-sweep pointer-events-none absolute inset-0 bg-gradient-to-r from-gc-blue/25 via-gc-blue-gl/15 to-transparent"
        aria-hidden
      />
      {href ? (
        <a href={href} className="relative block">
          {body}
        </a>
      ) : (
        body
      )}
    </motion.div>
  )
}
