import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { Container } from '../layout/Container'

export function CtaBand() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      id="cta"
      ref={ref}
      className="relative overflow-hidden py-[150px] text-center"
    >
      <div
        className="absolute left-1/2 top-1/2 h-[600px] w-[900px] -translate-x-1/2 -translate-y-1/2 blur-[10px]"
        style={{
          background:
            'radial-gradient(ellipse, rgba(30,78,180,0.4), transparent 65%)',
        }}
        aria-hidden
      />
      <Container>
        <motion.h2
          className="relative text-[clamp(36px,6.4vw,90px)] font-medium leading-[0.96] tracking-[-0.04em] text-white"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.2, 0.6, 0.2, 1] }}
        >
          Have a vision?
          <br />
          Let&apos;s{' '}
          <span className="font-serif font-light italic text-blueprint">
            engineer
          </span>{' '}
          it.
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <Link
            to="/contact"
            className="relative mt-[46px] inline-flex items-center gap-3.5 rounded-[2px] bg-gc-blue px-8 py-[18px] text-[15px] tracking-[0.02em] text-white transition-[background,gap] duration-300 hover:bg-gc-blue-br hover:gap-5"
          >
            Start a project <span className="text-lg">→</span>
          </Link>
        </motion.div>
      </Container>
    </section>
  )
}
