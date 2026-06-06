import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import { Container } from './Container'
import { Mono } from '../ui/Mono'

type PageShellProps = {
  eyebrow: string
  title: ReactNode
  lede?: string
  children: ReactNode
}

export function PageShell({ eyebrow, title, lede, children }: PageShellProps) {
  return (
    <div className="relative min-h-screen pt-[100px] pb-24">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 50% 0%, rgba(30,78,180,0.35), transparent 70%)',
        }}
        aria-hidden
      />
      <Container className="relative">
        <motion.header
          className="mb-16 max-w-3xl"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <Mono className="mb-5 inline-flex items-center gap-3 text-blueprint">
            <span className="h-px w-10 bg-blueprint" />
            {eyebrow}
          </Mono>
          <h1 className="text-[clamp(36px,5.5vw,72px)] font-medium leading-[1.02] tracking-[-0.03em] text-white">
            {title}
          </h1>
          {lede && (
            <p className="mt-6 text-[18px] leading-[1.55] text-fg-dim">{lede}</p>
          )}
        </motion.header>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      </Container>
    </div>
  )
}
