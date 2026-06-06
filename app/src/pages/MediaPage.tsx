import { PageShell } from '../components/layout/PageShell'
import { CompanyFilmPlayer } from '../components/media/CompanyFilmPlayer'
import { FooterSocial } from '../components/footer/FooterSocial'
import { Mono } from '../components/ui/Mono'

export function MediaPage() {
  return (
    <main>
      <PageShell
        eyebrow="Media"
        title="Films, updates & channels"
        lede="Company presentation, project films, and our social channels."
      >
        <div className="mb-6">
          <Mono className="mb-4 text-gc-blue-gl">Company presentation · Est. 1980</Mono>
          <CompanyFilmPlayer className="aspect-video w-full border border-[var(--line-2)]" />
        </div>

        <div className="mt-14 grid gap-10 border-t border-[var(--line)] pt-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-xl font-semibold text-white">Follow Gulf Consult</h2>
            <FooterSocial />
          </div>
        </div>
      </PageShell>
    </main>
  )
}
