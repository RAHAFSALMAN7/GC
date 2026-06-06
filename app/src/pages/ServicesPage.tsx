import { PageShell } from '../components/layout/PageShell'

const SERVICES = [
  {
    n: '01',
    title: 'Civil · Structural · MEP',
    body: 'Reinforced concrete and steel, mechanical, electrical and environmental systems — the load-bearing discipline behind every project.',
  },
  {
    n: '02',
    title: 'Architecture & Planning',
    body: 'Community planning, site development, architecture, interior and landscape — functional design with an architectural outlook.',
  },
  {
    n: '03',
    title: 'Project Management',
    body: 'Comprehensive project management and construction supervision that carries the design intact from drawing to handover.',
  },
  {
    n: '04',
    title: 'Quality Assurance',
    body: 'Rigorous QA processes across design and construction phases to ensure deliverables meet specification and code.',
  },
]

export function ServicesPage() {
  return (
    <main>
      <PageShell
        eyebrow="Services"
        title="Disciplines that carry a vision to handover"
        lede="Integrated architects and engineers — one team from master plan to ribbon-cutting."
      >
        <div className="grid gap-px bg-[var(--line)] md:grid-cols-2">
          {SERVICES.map((s) => (
            <article
              key={s.n}
              className="bg-ink p-10 transition-colors hover:bg-ink-2"
            >
              <span className="font-mono text-[11px] tracking-[0.14em] text-gc-blue-gl">
                {s.n}
              </span>
              <h2 className="mt-5 text-2xl font-semibold tracking-[-0.01em] text-white">
                {s.title}
              </h2>
              <p className="mt-3 text-[15px] leading-[1.55] text-fg-dim">{s.body}</p>
            </article>
          ))}
        </div>
      </PageShell>
    </main>
  )
}
