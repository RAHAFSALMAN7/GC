import { PageShell } from '../components/layout/PageShell'

export function ClientsPage() {
  return (
    <main>
      <PageShell
        eyebrow="Clients"
        title="Partners across industry and infrastructure"
        lede="Gulf Consult has delivered for public and private sector clients throughout Saudi Arabia."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            'Industrial & manufacturing',
            'Commercial & mixed-use',
            'Oil & gas infrastructure',
            'Municipal & civic',
            'Healthcare & education',
            'Waterfront & urban',
          ].map((sector) => (
            <div
              key={sector}
              className="border border-[var(--line)] bg-ink-2/40 px-8 py-10 text-center"
            >
              <span className="text-[15px] tracking-wide text-fg-dim">{sector}</span>
            </div>
          ))}
        </div>
        <p className="mt-12 max-w-2xl text-[15px] text-fg-faint">
          Client names and case studies can be published here as approved for release.
          Contact us to discuss references relevant to your sector.
        </p>
      </PageShell>
    </main>
  )
}
