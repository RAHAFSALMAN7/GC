import { motion } from 'framer-motion'
import { BrandLogo } from '../brand/BrandLogo'
import { Container } from '../layout/Container'
import { Mono } from '../ui/Mono'
import { ScrollCue } from '../ui/ScrollCue'

export function HeroSection() {
  return (
    <header
      id="top"
      className="relative flex min-h-screen flex-col justify-end overflow-hidden pb-[54px]"
    >
      <div
        className="animate-grid-drift absolute inset-0 z-0 bg-[length:74px_74px] [background-image:linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_90%_80%_at_50%_30%,#000_20%,transparent_78%)]"
        aria-hidden
      />
      <div
        className="absolute left-1/2 top-[8%] z-0 h-[1100px] w-[1100px] -translate-x-1/2 blur-[20px]"
        style={{
          background:
            'radial-gradient(circle, rgba(30,78,180,0.5), rgba(30,78,180,0.14) 38%, transparent 66%)',
        }}
        aria-hidden
      />
      <BrandLogo
        variant="hero"
        className="pointer-events-none absolute right-[-6%] top-1/2 z-0 w-[760px] max-w-[62vw] -translate-y-1/2 opacity-50"
      />

      <div className="absolute left-0 right-0 top-[122px] z-[2]">
        <Container className="flex flex-wrap justify-between gap-5 text-fg-faint">
          <Mono>Architects &amp; Engineers</Mono>
          <Mono>Established 1980 · Al Khobar, KSA</Mono>
          <Mono>Eastern Province → The Kingdom</Mono>
        </Container>
      </div>

      <Container className="relative z-[2]">
        <motion.span
          className="mb-[30px] inline-flex items-center gap-3 text-blueprint"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <Mono className="flex items-center gap-3">
            <span className="h-px w-[46px] bg-blueprint" />
            Four decades of building proof
          </Mono>
        </motion.span>
        <motion.h1
          className="text-balance text-[clamp(32px,4.7vw,66px)] font-medium leading-[1.05] tracking-[-0.03em] text-white"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          We don&apos;t draw buildings.
          <br />
          We{' '}
          <span className="font-serif text-[1em] font-light italic text-blueprint">
            engineer
          </span>{' '}
          the{' '}
          <span className="font-serif text-[1em] font-light italic text-blueprint">
            landmarks
          </span>
          <br />
          a nation <span className="font-normal text-fg-dim">grows around.</span>
        </motion.h1>
        <div className="mt-[54px] flex flex-wrap items-end justify-between gap-[30px]">
          <p className="max-w-[440px] text-[17px] leading-[1.55] text-fg-dim">
            From the first line of a master plan to the day a city moves in —{' '}
            <b className="font-medium text-fg">
              Gulf Consult takes a vision the whole way.
            </b>{' '}
            Scroll to watch one project become real.
          </p>
          <ScrollCue label="Scroll to begin · Vision → Landmark" />
        </div>
      </Container>
    </header>
  )
}
