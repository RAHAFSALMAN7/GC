import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '../layout/Container'
import { CompanyFilmPlayer } from '../media/CompanyFilmPlayer'
import { Mono } from '../ui/Mono'
import {
  COMPANY_DISCIPLINES,
  COMPANY_LEADER,
  COMPANY_STORY_BODY,
  COMPANY_STORY_LEAD,
} from '../../data/companyStory'

export function CompanyFilmSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      id="company-film"
      className="company-film relative overflow-hidden border-y border-[var(--line)] py-20 md:py-28"
      aria-label="Company presentation"
    >
      <div className="company-film-glow pointer-events-none absolute inset-0" aria-hidden />

      <Container className="relative">
        <motion.div
          className="mb-12 flex flex-wrap items-end justify-between gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.65 }}
        >
          <div>
            <Mono className="text-gc-blue-gl">Company film</Mono>
            <h2 className="mt-4 max-w-xl text-[clamp(28px,4vw,48px)] font-medium leading-[1.05] tracking-[-0.03em] text-white">
              The story behind{' '}
              <span className="font-serif italic text-blueprint">four decades</span>{' '}
              of Gulf Consult
            </h2>
          </div>
          <Link
            to="/about"
            className="font-mono text-[10px] tracking-[0.16em] text-fg-dim uppercase transition-colors hover:text-gc-blue-gl"
          >
            Full about page →
          </Link>
        </motion.div>

        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: -28 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <CompanyFilmPlayer className="aspect-video w-full border border-[var(--line-2)]" />
          </motion.div>

          <motion.div
            className="flex flex-col justify-center lg:col-span-5"
            initial={{ opacity: 0, x: 28 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.18, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[17px] leading-[1.65] text-fg">{COMPANY_STORY_LEAD}</p>

            <div className="my-6 border-l-2 border-gc-blue-gl/50 py-1 pl-5">
              <Mono className="text-[9px] text-fg-faint">Leadership</Mono>
              <p className="mt-2 text-lg font-medium text-white">{COMPANY_LEADER}</p>
            </div>

            <p className="text-[15px] leading-[1.7] text-fg-dim">{COMPANY_STORY_BODY}</p>

            <div className="mt-8 flex flex-wrap gap-2">
              {COMPANY_DISCIPLINES.slice(0, 6).map((tag, i) => (
                <motion.span
                  key={tag}
                  className="rounded-sm border border-[var(--line)] bg-ink-2/60 px-2.5 py-1 font-mono text-[9px] tracking-[0.08em] text-fg-faint uppercase"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.35 + i * 0.04 }}
                >
                  {tag}
                </motion.span>
              ))}
              <span className="self-center font-mono text-[9px] text-gc-blue-gl">+ more</span>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
