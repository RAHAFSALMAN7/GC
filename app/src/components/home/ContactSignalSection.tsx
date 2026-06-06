import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '../layout/Container'
import { Mono } from '../ui/Mono'
import {
  CONTACT_EMAIL,
  CONTACT_EMAIL_LABEL,
  CONTACT_HOURS,
  CONTACT_HOURS_LABEL,
  CONTACT_PHONE,
  CONTACT_PHONE_RAW,
  CONTACT_SUPPORT,
} from '../../data/contactInfo'

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
const OPEN_DAYS = [0, 1, 2, 3, 4] // Sun–Thu

function LiveClock() {
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => {
      const now = new Date()
      setTime(
        now.toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
          timeZone: 'Asia/Riyadh',
        }),
      )
    }
    tick()
    const id = setInterval(tick, 30_000)
    return () => clearInterval(id)
  }, [])

  return (
    <span className="font-mono text-[11px] tracking-[0.12em] text-gc-blue-gl tabular-nums">
      KSA {time || '—:—'}
    </span>
  )
}

export function ContactSignalSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      className="contact-signal relative z-[4] overflow-hidden border-y border-[var(--line)] py-16 md:py-20"
      aria-label="Contact and support"
    >
      <div className="contact-signal-grid pointer-events-none absolute inset-0 opacity-30" aria-hidden />
      <motion.div
        className="contact-signal-beam pointer-events-none absolute top-1/2 h-px w-[40%]"
        animate={inView ? { left: ['-40%', '140%'] } : {}}
        transition={{ duration: 5, repeat: Infinity, repeatDelay: 3, ease: 'linear' }}
        aria-hidden
      />

      <Container className="relative">
        <motion.div
          className="mb-10 flex flex-wrap items-end justify-between gap-4"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Mono className="text-blueprint">Reach the studio</Mono>
          <LiveClock />
        </motion.div>

        <div className="relative grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Phone + 24/7 */}
          <motion.article
            className="contact-node contact-node--phone relative lg:col-span-5"
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact-node-inner h-full p-8 md:p-10">
              <span className="contact-orbit pointer-events-none" aria-hidden />
              <div className="relative z-[1]">
                <div className="mb-6 flex items-start justify-between gap-4">
                  <Mono className="text-fg-faint">Direct line</Mono>
                  <span className="contact-ping flex items-center gap-2 rounded-full border border-gc-blue-gl/40 bg-gc-blue/20 px-3 py-1.5">
                    <span className="contact-ping-dot h-2 w-2 rounded-full bg-gc-blue-gl" />
                    <span className="font-mono text-[9px] tracking-[0.18em] text-gc-blue-gl uppercase">
                      {CONTACT_SUPPORT}
                    </span>
                  </span>
                </div>
                <a
                  href={`tel:${CONTACT_PHONE_RAW}`}
                  className="contact-phone group block text-[clamp(28px,4.2vw,48px)] font-medium leading-none tracking-[-0.03em] text-white"
                >
                  {CONTACT_PHONE.split('').map((ch, i) => (
                    <motion.span
                      key={`${ch}-${i}`}
                      className="inline-block"
                      whileHover={{
                        y: ch === ' ' ? 0 : -3,
                        color: '#7FB0F0',
                      }}
                      transition={{ delay: i * 0.015, type: 'spring', stiffness: 400 }}
                    >
                      {ch}
                    </motion.span>
                  ))}
                </a>
                <p className="mt-4 text-[13px] text-fg-faint">
                  Call anytime — dedicated support around the clock.
                </p>
              </div>
            </div>
          </motion.article>

          {/* Operating hours */}
          <motion.article
            className="contact-node contact-node--hours relative lg:col-span-3"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.16, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact-node-inner flex h-full flex-col justify-between p-8">
              <div>
                <Mono className="text-fg-faint">{CONTACT_HOURS_LABEL}</Mono>
                <p className="mt-5 text-lg font-medium leading-snug tracking-[-0.02em] text-white">
                  {CONTACT_HOURS}
                </p>
              </div>
              <div className="mt-8">
                <div className="flex justify-between gap-1">
                  {DAYS.map((d, i) => (
                    <div key={`${d}-${i}`} className="flex flex-1 flex-col items-center gap-2">
                      <motion.div
                        className={`h-16 w-full max-w-[28px] rounded-sm border ${
                          OPEN_DAYS.includes(i)
                            ? 'border-gc-blue-gl/50 bg-gradient-to-t from-gc-blue/50 to-gc-blue-gl/30'
                            : 'border-[var(--line)] bg-ink-2/80'
                        }`}
                        initial={{ scaleY: 0 }}
                        animate={inView ? { scaleY: 1 } : {}}
                        transition={{ delay: 0.3 + i * 0.05, duration: 0.5 }}
                        style={{ originY: 1 }}
                      />
                      <span
                        className={`font-mono text-[9px] ${
                          OPEN_DAYS.includes(i) ? 'text-gc-blue-gl' : 'text-fg-faint'
                        }`}
                      >
                        {d}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex items-center gap-2">
                  <span className="font-mono text-[9px] text-fg-faint">08:00</span>
                  <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-[var(--line)]">
                    <motion.div
                      className="absolute inset-y-0 left-[33%] right-[8%] rounded-full bg-gradient-to-r from-gc-blue to-gc-blue-gl"
                      initial={{ scaleX: 0 }}
                      animate={inView ? { scaleX: 1 } : {}}
                      transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                      style={{ originX: 0 }}
                    />
                  </div>
                  <span className="font-mono text-[9px] text-fg-faint">20:00</span>
                </div>
              </div>
            </div>
          </motion.article>

          {/* Email */}
          <motion.article
            className="contact-node contact-node--mail relative lg:col-span-4"
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.24, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact-node-inner flex h-full flex-col justify-between p-8 md:p-10">
              <div className="relative z-[1]">
                <Mono className="text-fg-faint">{CONTACT_EMAIL_LABEL}</Mono>
                <motion.a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="contact-mail-link mt-6 block break-all text-[clamp(22px,3vw,36px)] font-medium tracking-[-0.02em] text-white"
                  whileHover={{ color: '#7FB0F0' }}
                >
                  <span className="text-blueprint">admin</span>
                  <span className="text-fg-dim">@</span>
                  <span>gc-eng.com</span>
                </motion.a>
                <motion.span
                  className="contact-mail-cursor ml-0.5 inline-block h-[1em] w-0.5 bg-gc-blue-gl align-middle"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1.1, repeat: Infinity }}
                  aria-hidden
                />
              </div>
              <Link
                to="/contact"
                className="group relative z-[1] mt-8 inline-flex items-center gap-3 font-mono text-[10px] tracking-[0.16em] text-fg-dim uppercase transition-colors hover:text-white"
              >
                Full contact form
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
              <svg
                className="pointer-events-none absolute right-6 top-6 h-20 w-20 text-blueprint/25"
                viewBox="0 0 80 80"
                fill="none"
                aria-hidden
              >
                <motion.path
                  d="M8 18 H72 V62 H8 Z M8 22 L40 48 L72 22"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0.3 }}
                  animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                  transition={{ duration: 1.4, delay: 0.35 }}
                />
              </svg>
            </div>
          </motion.article>
        </div>

      </Container>
    </section>
  )
}
