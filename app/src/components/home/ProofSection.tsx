import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { Container } from '../layout/Container'
import { Mono } from '../ui/Mono'

const MARQUEE_ITEMS = [
  'Land Rig · Ras Al Khair',
  'TEDA Industrial City · Dammam',
  'Aasia Allied Factories · Jubail',
  'Al-Jomiah Bottling Plant · Hafer Al-Batin',
]

const DISCIPLINES = [
  {
    n: '01 — Engineering',
    title: 'Civil · Structural · MEP',
    body: 'Reinforced concrete and steel, mechanical, electrical and environmental systems — the load-bearing discipline behind every project.',
  },
  {
    n: '02 — Architecture & Planning',
    title: 'From master plan to detail',
    body: 'Community planning, site development, architecture, interior and landscape — functional design with an architectural outlook.',
  },
  {
    n: '03 — Project Management',
    title: 'Delivered, supervised, real',
    body: 'Comprehensive project management and construction supervision that carries the design intact from drawing to handover.',
  },
]

export function ProofSection() {
  const headRef = useRef(null)
  const headInView = useInView(headRef, { once: true, margin: '-80px' })

  return (
    <section
      id="proof"
      className="relative border-t border-[var(--line)] bg-gradient-to-b from-ink-2 to-ink pt-[130px]"
    >
      <Container>
        <motion.div
          ref={headRef}
          className="grid grid-cols-1 gap-10 md:grid-cols-[200px_1fr]"
          initial={{ opacity: 0, y: 26 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.2, 0.6, 0.2, 1] }}
        >
          <div>
            <Mono className="text-gc-blue-gl">06 — The proof</Mono>
          </div>
          <div>
            <h2 className="text-[clamp(30px,4.6vw,58px)] font-medium leading-none tracking-[-0.03em] text-white">
              One story, told
              <br />
              hundreds of times.
            </h2>
            <p className="mt-6 max-w-[560px] text-[19px] leading-normal text-fg-dim">
              That journey — vision to landmark — is the work. Across four decades
              and the industrial heart of the Kingdom, Gulf Consult has run it from
              the first line to the ribbon-cutting.
            </p>
          </div>
        </motion.div>
      </Container>

      <div
        className="mt-[84px] overflow-hidden border-y border-[var(--line)] py-[26px] [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]"
      >
        <div className="animate-marquee flex w-max gap-[54px]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className="flex items-center gap-[54px] whitespace-nowrap text-[30px] font-medium tracking-[-0.01em] text-fg-faint after:h-[7px] after:w-[7px] after:rounded-full after:bg-gc-blue after:content-['']"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <Container className="p-0">
        <div className="grid grid-cols-1 gap-px bg-[var(--line)] md:grid-cols-3">
          {DISCIPLINES.map((d) => (
            <motion.div
              key={d.n}
              className="bg-ink px-10 pb-14 pt-12 transition-colors duration-400 hover:bg-ink-2"
              whileHover={{ backgroundColor: '#0A0F1C' }}
            >
              <Mono className="text-gc-blue-gl tracking-[0.14em]">{d.n}</Mono>
              <h3 className="my-5 text-[25px] font-semibold tracking-[-0.01em] text-white">
                {d.title}
              </h3>
              <p className="text-[15px] leading-[1.55] text-fg-dim">{d.body}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}
