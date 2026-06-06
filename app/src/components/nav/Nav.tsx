import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { BrandLogo } from '../brand/BrandLogo'
import { MAIN_NAV } from '../../data/navigation'

type NavProps = {
  navRef: React.RefObject<HTMLElement | null>
}

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `text-[13px] tracking-[0.02em] transition-colors duration-300 ${
    isActive ? 'text-white' : 'text-fg-dim hover:text-white'
  }`

export function Nav({ navRef }: NavProps) {
  const [solid, setSolid] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed inset-x-0 top-0 z-[120] flex items-center justify-between border-b px-6 py-5 transition-[background,backdrop-filter,border-color] duration-500 md:px-11 ${
          solid || menuOpen
            ? 'border-[var(--line)] bg-[rgba(6,9,18,0.72)] backdrop-blur-[14px]'
            : 'border-transparent'
        }`}
        id="nav"
      >
        <Link className="flex items-center gap-3.5" to="/">
          <BrandLogo className="h-[34px] w-[34px] shrink-0" />
          <span className="flex flex-col leading-none">
            <b className="text-base font-bold tracking-[0.04em] text-white">
              GULF CONSULT
            </b>
            <span
              className="font-ar mt-[3px] text-[10.5px] text-fg-dim"
              dir="rtl"
            >
              مكتب الخليج للاستشارات الهندسية
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          {MAIN_NAV.map((link) => (
            <NavLink key={link.path} to={link.path} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <motion.div className="hidden sm:block" whileHover={{ scale: 1.02 }}>
            <Link
              to="/contact"
              className="rounded-[2px] border border-[var(--line-2)] px-[18px] py-2.5 text-xs tracking-[0.04em] text-white transition-colors duration-300 hover:border-gc-blue hover:bg-gc-blue"
            >
              Start a project
            </Link>
          </motion.div>

          <button
            type="button"
            className="relative flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span
              className={`h-px w-5 bg-white transition-transform duration-300 ${menuOpen ? 'translate-y-[7px] rotate-45' : ''}`}
            />
            <span
              className={`h-px w-5 bg-white transition-opacity duration-300 ${menuOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`h-px w-5 bg-white transition-transform duration-300 ${menuOpen ? '-translate-y-[7px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[110] bg-ink/95 backdrop-blur-md lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <nav
              className="flex h-full flex-col justify-center px-10 pt-24"
              aria-label="Mobile navigation"
            >
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/"
                    className="block py-3 font-mono text-[11px] tracking-[0.2em] text-fg-faint uppercase"
                    onClick={() => setMenuOpen(false)}
                  >
                    Home
                  </Link>
                </li>
                {MAIN_NAV.map((link, i) => (
                  <motion.li
                    key={link.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <NavLink
                      to={link.path}
                      className={({ isActive }) =>
                        `block py-3 text-2xl font-medium tracking-[-0.02em] ${
                          isActive ? 'text-blueprint' : 'text-white'
                        }`
                      }
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
              <Link
                to="/contact"
                className="mt-10 inline-flex w-fit rounded-[2px] bg-gc-blue px-8 py-4 text-sm text-white"
                onClick={() => setMenuOpen(false)}
              >
                Start a project
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
