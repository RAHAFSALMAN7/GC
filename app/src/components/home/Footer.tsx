import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { BrandLogo } from '../brand/BrandLogo'
import { FooterContactLine } from '../footer/FooterContactLine'
import { FooterLink } from '../footer/FooterLink'
import { FooterSocial } from '../footer/FooterSocial'
import { Container } from '../layout/Container'
import { Mono } from '../ui/Mono'
import {
  FOOTER_ABOUT,
  FOOTER_ADDRESS,
  FOOTER_EMAIL,
  FOOTER_NAV,
  FOOTER_PHONE,
} from '../../data/footerContent'

function SectionLabel({ children, delay = 0 }: { children: string; delay?: number }) {
  return (
    <motion.div
      className="mb-6 flex items-center gap-3"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.span
        className="h-px w-10 bg-gc-blue-gl"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: delay + 0.15, duration: 0.8 }}
        style={{ originX: 0 }}
      />
      <Mono className="text-gc-blue-gl tracking-[0.24em]">{children}</Mono>
    </motion.div>
  )
}

export function Footer() {
  const rootRef = useRef<HTMLElement>(null)
  const inView = useInView(rootRef, { once: true, margin: '-60px' })
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), {
    stiffness: 120,
    damping: 18,
  })
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), {
    stiffness: 120,
    damping: 18,
  })
  const glowX = useSpring(useTransform(mx, [-0.5, 0.5], [35, 65]), {
    stiffness: 80,
    damping: 20,
  })
  const glowY = useSpring(useTransform(my, [-0.5, 0.5], [30, 70]), {
    stiffness: 80,
    damping: 20,
  })
  const glowBackground = useMotionTemplate`radial-gradient(ellipse 50% 40% at ${glowX}% ${glowY}%, rgba(30,78,180,0.22), transparent 70%)`

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = rootRef.current?.getBoundingClientRect()
    if (!r) return
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <footer
      ref={rootRef}
      className="footer-stage relative overflow-hidden border-t border-[var(--line)] pt-20 pb-12"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div
        className="footer-grid-bg pointer-events-none absolute inset-0 opacity-[0.35]"
        aria-hidden
      />
      <motion.div
        className="footer-scan pointer-events-none absolute left-0 right-0 top-0 z-[2] h-px"
        aria-hidden
        animate={inView ? { x: ['-100%', '200%'] } : {}}
        transition={{
          duration: 4.2,
          repeat: Infinity,
          repeatDelay: 2.8,
          ease: [0.45, 0, 0.15, 1],
        }}
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(91,146,255,0.9), rgba(127,176,240,0.4), transparent)',
          boxShadow: '0 0 24px rgba(91,146,255,0.5)',
        }}
      />

      <motion.div
        className="pointer-events-none absolute -right-[8%] bottom-[-12%] select-none font-display text-[clamp(100px,18vw,220px)] font-semibold leading-none tracking-[-0.06em] text-white/[0.03]"
        style={{ rotateX, rotateY, transformPerspective: 900 }}
        aria-hidden
      >
        GC
      </motion.div>

      <motion.div
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{ background: glowBackground }}
        aria-hidden
      />

      <Container className="relative z-[3]">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
          {/* About */}
          <motion.div
            className="lg:col-span-5"
            style={{ rotateX, rotateY, transformPerspective: 800 }}
          >
            <SectionLabel delay={0}>About us</SectionLabel>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <motion.div
                className="footer-logo-orbit relative flex h-[88px] w-[88px] shrink-0 items-center justify-center"
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.span
                  className="absolute inset-0 rounded-full border border-dashed border-blueprint/35"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
                />
                <motion.span
                  className="absolute inset-2 rounded-full border border-gc-blue-gl/25"
                  animate={{ rotate: -360 }}
                  transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                />
                <BrandLogo className="relative z-[1] h-11 w-11" />
              </motion.div>
              <motion.p
                className="max-w-md text-[15px] leading-[1.65] text-fg-dim"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.12, duration: 0.65 }}
              >
                {FOOTER_ABOUT}
              </motion.p>
            </div>
            <motion.p
              className="mt-6 font-mono text-[10px] tracking-[0.18em] text-fg-faint uppercase"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 }}
            >
              Est. 1980 · Architects &amp; Engineers
            </motion.p>
          </motion.div>

          {/* Contacts */}
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.65 }}
          >
            <SectionLabel delay={0.08}>Contacts</SectionLabel>
            <div className="relative">
              <motion.div
                className="pointer-events-none absolute -left-3 top-0 font-mono text-[9px] tracking-widest text-fg-faint/50"
                animate={{ opacity: [0.35, 0.9, 0.35] }}
                transition={{ duration: 2.4, repeat: Infinity }}
                aria-hidden
              >
                ◈ ADDR
              </motion.div>
              <FooterContactLine tag="Location" delay={0.15}>
                {FOOTER_ADDRESS}
              </FooterContactLine>
              <FooterContactLine
                href={`mailto:${FOOTER_EMAIL}`}
                tag="Email"
                delay={0.22}
              >
                {FOOTER_EMAIL}
              </FooterContactLine>
              <FooterContactLine
                href={`tel:${FOOTER_PHONE.replace(/\s/g, '')}`}
                tag="Phone"
                delay={0.28}
              >
                {FOOTER_PHONE}
              </FooterContactLine>
              <FooterSocial />
            </div>
          </motion.div>

          {/* Information */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.18, duration: 0.65 }}
          >
            <SectionLabel delay={0.16}>Information</SectionLabel>
            <nav
              className="flex flex-col gap-0.5"
              aria-label="Site information"
            >
              {FOOTER_NAV.map((item, i) => (
                <FooterLink
                  key={item.label}
                  to={item.to}
                  label={item.label}
                  index={i}
                />
              ))}
            </nav>
          </motion.div>
        </div>

        {/* Bottom strip */}
        <motion.div
          className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-[var(--line)] pt-8 md:flex-row md:items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <Mono className="text-fg-faint">
            © {new Date().getFullYear()} Gulf Consult · All rights reserved
          </Mono>
          <motion.div
            className="overflow-hidden font-mono text-[10px] tracking-[0.22em] text-fg-faint uppercase"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="text-gc-blue-gl">●</span> Al Khobar · Eastern Province · KSA
          </motion.div>
          <motion.div whileHover={{ color: '#fff' }}>
          <Link
            to="/"
            className="group flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-fg-dim uppercase"
          >
            <motion.span
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            >
              ↑
            </motion.span>
            Back to top
            <motion.span
              className="h-px w-0 bg-gc-blue-gl group-hover:w-8"
              transition={{ duration: 0.35 }}
            />
          </Link>
          </motion.div>
        </motion.div>
      </Container>
    </footer>
  )
}
