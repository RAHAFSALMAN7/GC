import { PageShell } from '../components/layout/PageShell'
import { FooterSocial } from '../components/footer/FooterSocial'
import {
  FOOTER_ADDRESS,
  FOOTER_EMAIL,
  FOOTER_PHONE,
} from '../data/footerContent'

export function ContactPage() {
  return (
    <main>
      <PageShell
        eyebrow="Contact us"
        title={
          <>
            Have a vision? Let&apos;s{' '}
            <span className="font-serif italic text-blueprint">engineer</span> it.
          </>
        }
        lede="Tell us about your site, scope, and timeline — we'll respond promptly."
      >
        <div className="grid gap-14 lg:grid-cols-2">
          <form
            className="space-y-5 border border-[var(--line)] bg-ink-2/30 p-8"
            onSubmit={(e) => e.preventDefault()}
          >
            {[
              ['Name', 'text', 'Your name'],
              ['Email', 'email', 'you@company.com'],
              ['Phone', 'tel', '+966 …'],
            ].map(([label, type, placeholder]) => (
              <label key={label} className="block">
                <span className="mb-2 block font-mono text-[10px] tracking-[0.16em] text-fg-faint uppercase">
                  {label}
                </span>
                <input
                  type={type}
                  placeholder={placeholder}
                  className="w-full border border-[var(--line)] bg-ink px-4 py-3 text-fg outline-none transition-colors focus:border-gc-blue-gl"
                />
              </label>
            ))}
            <label className="block">
              <span className="mb-2 block font-mono text-[10px] tracking-[0.16em] text-fg-faint uppercase">
                Message
              </span>
              <textarea
                rows={5}
                placeholder="Project brief, location, approximate scale…"
                className="w-full resize-y border border-[var(--line)] bg-ink px-4 py-3 text-fg outline-none transition-colors focus:border-gc-blue-gl"
              />
            </label>
            <button
              type="submit"
              className="w-full rounded-[2px] bg-gc-blue py-4 text-[15px] text-white transition-colors hover:bg-gc-blue-br"
            >
              Send inquiry
            </button>
          </form>

          <div>
            <div className="space-y-8 border-l border-[var(--line)] pl-8">
              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] text-gc-blue-gl uppercase">
                  Address
                </div>
                <p className="mt-3 text-[15px] leading-[1.6] text-fg-dim">{FOOTER_ADDRESS}</p>
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] text-gc-blue-gl uppercase">
                  Email
                </div>
                <a
                  href={`mailto:${FOOTER_EMAIL}`}
                  className="mt-3 block text-lg text-white hover:text-blueprint"
                >
                  {FOOTER_EMAIL}
                </a>
              </div>
              <div>
                <div className="font-mono text-[10px] tracking-[0.2em] text-gc-blue-gl uppercase">
                  Phone
                </div>
                <a
                  href={`tel:${FOOTER_PHONE.replace(/\s/g, '')}`}
                  className="mt-3 block text-lg text-white hover:text-blueprint"
                >
                  {FOOTER_PHONE}
                </a>
              </div>
            </div>
            <div className="mt-10">
              <FooterSocial />
            </div>
          </div>
        </div>
      </PageShell>
    </main>
  )
}
