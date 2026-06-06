import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PageShell } from '../components/layout/PageShell'

const FAQ = [
  {
    q: 'What services does Gulf Consult provide?',
    a: 'Architecture, master planning, civil, structural, and MEP engineering, plus project management and construction supervision.',
  },
  {
    q: 'Where are you located?',
    a: 'Our headquarters is in Al Khobar, Eastern Province, Saudi Arabia — opposite Rashid Mall on Firas Ibn Al-Nudur Street.',
  },
  {
    q: 'What scale of projects do you handle?',
    a: 'From site planning to major industrial and high-rise developments — our team is structured to deliver projects of any magnitude.',
  },
  {
    q: 'How do I start a new project inquiry?',
    a: 'Reach us via the Contact page, email admin@gc-eng.com, or call +966 13 898 7080.',
  },
]

export function QaPage() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <main>
      <PageShell
        eyebrow="Q/A"
        title="Frequently asked questions"
        lede="Quick answers — for detailed proposals, contact our team directly."
      >
        <div className="max-w-3xl divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {FAQ.map((item, i) => (
            <div key={item.q}>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-4 py-6 text-left"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="text-lg font-medium text-white">{item.q}</span>
                <span className="font-mono text-gc-blue-gl">{open === i ? '−' : '+'}</span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="overflow-hidden pb-6 text-[15px] leading-[1.6] text-fg-dim"
                  >
                    {item.a}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </PageShell>
    </main>
  )
}
