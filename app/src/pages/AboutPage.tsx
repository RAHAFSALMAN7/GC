import { PageShell } from '../components/layout/PageShell'
import { CompanyFilmPlayer } from '../components/media/CompanyFilmPlayer'
import { Mono } from '../components/ui/Mono'
import {
  COMPANY_DISCIPLINES,
  COMPANY_LEADER,
  COMPANY_STORY_BODY,
  COMPANY_STORY_LEAD,
} from '../data/companyStory'
import { FOOTER_ABOUT } from '../data/footerContent'

export function AboutPage() {
  return (
    <main>
      <PageShell
        eyebrow="About"
        title={
          <>
            Four decades of <span className="font-serif italic text-blueprint">engineering proof</span>
          </>
        }
        lede="Established 1980 in Al Khobar — serving the Eastern Province and the Kingdom."
      >
        <div className="mb-14 overflow-hidden border border-[var(--line-2)]">
          <CompanyFilmPlayer className="aspect-video w-full" />
        </div>

        <div className="grid gap-10 border-t border-[var(--line)] pt-12 md:grid-cols-2">
          <div className="space-y-6">
            <p className="text-[17px] leading-[1.65] text-fg">{COMPANY_STORY_LEAD}</p>
            <div className="border-l border-gc-blue-gl/40 pl-6">
              <Mono className="text-fg-faint">Managing leadership</Mono>
              <p className="mt-2 text-xl text-white">{COMPANY_LEADER}</p>
            </div>
            <p className="text-[15px] leading-[1.7] text-fg-dim">{COMPANY_STORY_BODY}</p>
          </div>
          <div className="space-y-8">
            <p className="text-[17px] leading-[1.65] text-fg-dim">{FOOTER_ABOUT}</p>
            <div className="space-y-6 border-l border-[var(--line)] pl-8">
              {[
                ['Founded', '1980 · Al Khobar, KSA'],
                ['Disciplines', 'Architecture · Civil · Structural · MEP'],
                ['Reach', 'Eastern Province → The Kingdom'],
              ].map(([k, v]) => (
                <div key={k}>
                  <div className="font-mono text-[10px] tracking-[0.2em] text-gc-blue-gl uppercase">
                    {k}
                  </div>
                  <div className="mt-2 text-lg text-white">{v}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {COMPANY_DISCIPLINES.map((tag) => (
                <span
                  key={tag}
                  className="border border-[var(--line)] px-2 py-1 font-mono text-[9px] tracking-wide text-fg-faint uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </PageShell>
    </main>
  )
}
