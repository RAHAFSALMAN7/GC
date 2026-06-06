import { motion } from 'framer-motion'
import { FOOTER_SOCIAL } from '../../data/footerContent'
import { Mono } from '../ui/Mono'

function SocialIcon({ id }: { id: (typeof FOOTER_SOCIAL)[number]['id'] }) {
  const common = 'h-[18px] w-[18px] fill-current'

  switch (id) {
    case 'facebook':
      return (
        <svg className={common} viewBox="0 0 24 24" aria-hidden>
          <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H6v4h3v8h4v-8h3l1-4h-4v-2c0-0.6 0.4-1 1-1z" />
        </svg>
      )
    case 'x':
      return (
        <svg className={common} viewBox="0 0 24 24" aria-hidden>
          <path d="M16.6 5h3.1l-6.8 7.8L21 19h-6.2l-4.9-6.4L4.2 19H1l7.3-8.4L3 5h6.4l4.4 5.8L16.6 5zm-1.1 12.2h1.7L7.9 6.8H6.1l9.4 10.4z" />
        </svg>
      )
    case 'linkedin':
      return (
        <svg className={common} viewBox="0 0 24 24" aria-hidden>
          <path d="M6.5 8.7H2.4v12.7h4.1V8.7zm-2-6.2C2.7 2.5 1.5 3.7 1.5 5.2s1.2 2.7 3 2.7 3-1.2 3-2.7-1.2-2.7-3-2.7zm6.4 6.2H7.8v12.7h4.1v-6.6c0-3.5 4.5-3.8 4.5 0v6.6h4.1V14.2c0-5.9-7.1-5.7-8.6-2.8l.1-2.7z" />
        </svg>
      )
    case 'youtube':
      return (
        <svg className={common} viewBox="0 0 24 24" aria-hidden>
          <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18 5 12 5 12 5s-6 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C6 19 12 19 12 19s6 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8 26 26 0 0 0 .4-4.8 26 26 0 0 0-.4-4.8zM10 15.5V8.5l5.5 3.5L10 15.5z" />
        </svg>
      )
    default:
      return null
  }
}

export function FooterSocial() {
  return (
    <motion.div
      className="mt-8"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.32, duration: 0.55 }}
    >
      <Mono className="mb-4 block text-[9px] tracking-[0.22em] text-fg-faint">
        Follow us
      </Mono>
      <ul className="flex flex-wrap gap-3" aria-label="Social media">
        {FOOTER_SOCIAL.map((item, i) => (
          <li key={item.id}>
            <motion.a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.label} (opens in new tab)`}
              className="footer-social-btn group relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border border-[var(--line-2)] text-fg-dim transition-colors hover:border-gc-blue-gl/70 hover:text-white"
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 + i * 0.06, duration: 0.45 }}
              whileHover={{ scale: 1.12, rotate: i % 2 === 0 ? -6 : 6 }}
              whileTap={{ scale: 0.95 }}
            >
              <span
                className="footer-social-ring pointer-events-none absolute inset-0 rounded-full border border-dashed border-blueprint/30"
                aria-hidden
              />
              <span
                className="footer-social-glow pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity group-hover:opacity-100"
                aria-hidden
              />
              <span className="relative z-[1]">
                <SocialIcon id={item.id} />
              </span>
              <span className="footer-social-label pointer-events-none absolute -bottom-7 left-1/2 z-[2] -translate-x-1/2 whitespace-nowrap font-mono text-[8px] tracking-[0.14em] uppercase opacity-0 transition-opacity group-hover:opacity-100">
                {item.label}
              </span>
            </motion.a>
          </li>
        ))}
      </ul>
    </motion.div>
  )
}
