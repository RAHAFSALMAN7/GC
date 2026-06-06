import { Link } from 'react-router-dom'
import { PageShell } from '../components/layout/PageShell'

const ROLES = [
  'Senior Structural Engineer',
  'MEP Design Engineer',
  'Project Architect',
  'Construction Supervisor',
]

export function CareerPage() {
  return (
    <main>
      <PageShell
        eyebrow="Career"
        title="Build landmarks with us"
        lede="We employ a broad mix of qualified architects, engineers, and support staff."
      >
        <ul className="mb-12 divide-y divide-[var(--line)] border-y border-[var(--line)]">
          {ROLES.map((role, i) => (
            <li
              key={role}
              className="flex flex-wrap items-center justify-between gap-4 py-6"
            >
              <div>
                <span className="font-mono text-[10px] text-gc-blue-gl">
                  OPEN · {String(i + 1).padStart(2, '0')}
                </span>
                <h2 className="mt-1 text-xl text-white">{role}</h2>
              </div>
              <Link
                to="/contact"
                className="rounded-[2px] border border-[var(--line-2)] px-5 py-2.5 text-xs tracking-wide text-white transition-colors hover:border-gc-blue hover:bg-gc-blue"
              >
                Apply
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-fg-dim">
          Send your CV and portfolio to{' '}
          <a href="mailto:admin@gc-eng.com" className="text-blueprint hover:text-white">
            admin@gc-eng.com
          </a>
        </p>
      </PageShell>
    </main>
  )
}
