import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

type FooterLinkProps = {
  to: string
  label: string
  index: number
}

const letterVariants = {
  rest: { y: 0, rotate: 0 },
  hover: (i: number) => ({
    y: -5,
    rotate: i % 2 === 0 ? -5 : 5,
    transition: {
      type: 'spring' as const,
      stiffness: 520,
      damping: 14,
      delay: i * 0.02,
    },
  }),
}

export function FooterLink({ to, label, index }: FooterLinkProps) {
  const chars = label.split('')

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.04, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        initial="rest"
        whileHover="hover"
        className="inline-block"
      >
        <Link
          to={to}
          className="group relative inline-flex flex-wrap gap-0 py-1.5 font-display text-[15px] tracking-[-0.01em] text-fg-dim hover:text-white"
        >
          <span className="mr-2 font-mono text-[9px] tracking-[0.14em] text-gc-blue-gl/70 transition-colors group-hover:text-gc-blue-gl">
            {String(index + 1).padStart(2, '0')}
          </span>
          {chars.map((char, i) => (
            <motion.span
              key={`${label}-${i}`}
              className="inline-block origin-bottom"
              variants={letterVariants}
              custom={i}
            >
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          ))}
          <motion.span
            className="absolute -bottom-0.5 left-6 h-px origin-left bg-gc-blue-gl"
            variants={{
              rest: { scaleX: 0 },
              hover: { scaleX: 1 },
            }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ width: 'calc(100% - 1.5rem)' }}
          />
        </Link>
      </motion.div>
    </motion.div>
  )
}
